import React, { useState, useRef } from 'react';
import { useCMS } from '../../context/CMSContext';
import {
  Upload,
  Search,
  Trash2,
  Copy,
  Check,
  Download,
  Image as ImageIcon,
  ExternalLink,
  Info,
  Loader2,
} from 'lucide-react';
import { MediaItem } from '../../types';
import { ConfirmDialog } from './ConfirmDialog';

export const MediaLibrary: React.FC = () => {
  const {
    mediaLibrary,
    setMediaLibrary,
    uploadImageFile,
    deleteMediaItem,
    showToast,
    doctorProfile,
    siteSettings,
    setSiteSettings,
    saveToServer,
    blogs,
  } = useCMS();
  const [activeView, setActiveView] = useState<'website' | 'all'>('website');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItem, setSelectedItem] = useState<MediaItem | null>(null);
  const [itemToDelete, setItemToDelete] = useState<MediaItem | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const [dimensions, setDimensions] = useState<{ w: number; h: number } | null>(null);
  const [editName, setEditName] = useState('');
  const [editAlt, setEditAlt] = useState('');
  const [editTags, setEditTags] = useState('');
  const [replacingSlotKey, setReplacingSlotKey] = useState<string | null>(null);
  const replaceInputRef = useRef<HTMLInputElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const imageSlots = ((siteSettings as any)?.imageSlots || {}) as Record<string, string>;

  const handleReplaceSlotFile = async (files: FileList | null) => {
    const slotKey = replacingSlotKey;
    if (!files || files.length === 0 || !slotKey) return;
    const file = files[0];
    if (!file.type.startsWith('image/')) return;
    setIsUploading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('slotKey', slotKey);
      const token = sessionStorage.getItem('cms_admin_token') || localStorage.getItem('cms_admin_token') || '';
      const response = await fetch('/api/media/upload', {
        method: 'POST',
        headers: token ? { Authorization: `Bearer ${token}` } : undefined,
        credentials: 'include',
        body: formData,
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.success || !data.url) {
        throw new Error(data.error || `Upload failed (HTTP ${response.status})`);
      }
      const newUrl = data.url as string;
      setSiteSettings((prev) => {
        if (slotKey === 'branding.logo') {
          return { ...prev, logoUrl: newUrl };
        }
        const prevSlots = ((prev as any).imageSlots || {}) as Record<string, string>;
        return { ...prev, imageSlots: { ...prevSlots, [slotKey]: newUrl } } as typeof prev;
      });
      if (data.media) {
        setMediaLibrary((prev) => [data.media, ...prev]);
      }
      showToast('Image replaced and saved to Cloudflare R2 & D1');
    } catch (err: any) {
      showToast(err?.message || 'Failed to replace image');
    } finally {
      setIsUploading(false);
    }
    setReplacingSlotKey(null);
    if (replaceInputRef.current) replaceInputRef.current.value = '';
  };

  const getUsages = (url: string): string[] => {
    const usages: string[] = [];
    if (!url) return usages;
    if (url.includes('doctor_akash_cutout.png')) usages.push('Homepage Hero');
    if (url.includes('liver-hepatology-premium.png')) usages.push('Clinical Expertise — Liver & Hepatology');
    if (url.includes('advanced-endoscopy-premium.jpg')) usages.push('Clinical Expertise — Advanced Endoscopy');
    if (url.includes('gastroenterology-premium.png')) usages.push('Clinical Expertise — Gastroenterology');
    if (url.includes('weight-metabolic-care-premium.png')) usages.push('Clinical Expertise — Weight & Metabolic Care');
    if (siteSettings?.logoUrl === url) usages.push('Header & Brand Logo');
    if (doctorProfile?.profileImage === url) usages.push('Doctor Profile');
    if (Array.isArray(blogs)) {
      blogs.forEach((b) => {
        if (b.featuredImage === url) usages.push(`Blog post: ${b.title}`);
      });
    }
    return usages;
  };

  const selectAsset = (item: MediaItem) => {
    setSelectedItem(item);
    setDimensions(null);
    setEditName(item.name || '');
    setEditAlt(item.altText || '');
    setEditTags(Array.isArray((item as any).tags) ? (item as any).tags.join(', ') : (item as any).tags || '');
  };

  const handleSaveMeta = () => {
    if (!selectedItem) return;
    const parsedTags = editTags
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);
    setMediaLibrary((prev) =>
      prev.map((m) =>
        m.id === selectedItem.id
          ? ({ ...m, name: editName.trim() || m.name, altText: editAlt.trim(), tags: parsedTags } as MediaItem)
          : m
      )
    );
    setSelectedItem((prev) =>
      prev
        ? ({ ...prev, name: editName.trim() || prev.name, altText: editAlt.trim(), tags: parsedTags } as MediaItem)
        : prev
    );
    showToast('Asset details updated');
  };

  const filteredMedia = mediaLibrary.filter((m) => {
    const tagsStr = Array.isArray((m as any).tags) ? (m as any).tags.join(' ') : (m as any).tags || '';
    return `${m.name || ''} ${m.altText || ''} ${tagsStr} ${m.url || ''}`
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
  });

  const handleUploadFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setIsUploading(true);

    let count = 0;
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      if (file.type.startsWith('image/')) {
        const res = await uploadImageFile(file);
        if (res.success) count++;
      }
    }

    setIsUploading(false);
    if (count > 0) {
      showToast(`Successfully uploaded ${count} image${count > 1 ? 's' : ''}`);
    }
  };

  const handleCopyUrl = (url: string, id: string) => {
    navigator.clipboard.writeText(window.location.origin + url);
    setCopiedId(id);
    showToast('Image URL copied to clipboard');
    setTimeout(() => setCopiedId(null), 2500);
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-gray-100">
        <div>
          <h1 className="text-2xl font-heading font-bold text-gray-900 tracking-tight">Media Library</h1>
          <p className="text-sm text-gray-500 mt-1">
            Store, manage, and upload clinic banners, diagnostic endoscopy photos, and doctor profile assets.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept="image/*"
            className="hidden"
            onChange={(e) => handleUploadFiles(e.target.files)}
          />
          <button
            type="button"
            disabled={isUploading}
            onClick={() => fileInputRef.current?.click()}
            className="px-5 py-2.5 rounded-xl bg-[#0C9586] hover:bg-[#0A8577] text-white font-semibold text-sm shadow-md shadow-[#0C9586]/20 transition-all flex items-center gap-2"
          >
            {isUploading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Upload className="w-4 h-4" />
            )}
            <span>{isUploading ? 'Uploading Assets...' : 'Upload Media Files'}</span>
          </button>
        </div>
      </div>

      {/* Primary Two-View Switcher: Website Images | All Media */}
      <div className="flex items-center gap-2 border-b border-gray-200 pb-3">
        <button
          type="button"
          onClick={() => setActiveView('website')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors ${
            activeView === 'website'
              ? 'bg-[#087F70] text-white'
              : 'bg-white border border-gray-200 text-gray-600 hover:text-gray-900'
          }`}
        >
          Website Images
        </button>
        <button
          type="button"
          onClick={() => setActiveView('all')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors ${
            activeView === 'all'
              ? 'bg-[#087F70] text-white'
              : 'bg-white border border-gray-200 text-gray-600 hover:text-gray-900'
          }`}
        >
          All Media ({mediaLibrary.length})
        </button>
      </div>

      {activeView === 'website' ? (
        <div className="space-y-4">
          <input
            ref={replaceInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => handleReplaceSlotFile(e.target.files)}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {[
              {
                key: 'branding.logo',
                page: 'Global Branding',
                section: 'Navbar & Footer Logo',
                url: siteSettings?.logoUrl || '/uploads/WhatsApp_Image_2026-09-14_at_1-1789382569277-1ac6122c.jpeg',
              },
              {
                key: 'homepage.hero.doctor',
                page: 'Homepage',
                section: 'Hero Section — Doctor Portrait',
                url: imageSlots['homepage.hero.doctor'] || '/uploads/doctor_akash_cutout.png',
              },
              {
                key: 'homepage.expertise.liver',
                page: 'Homepage',
                section: 'Clinical Expertise — Liver & Hepatology',
                url: imageSlots['homepage.expertise.liver'] || '/uploads/liver-hepatology-premium.png',
              },
              {
                key: 'homepage.expertise.endoscopy',
                page: 'Homepage',
                section: 'Clinical Expertise — Advanced Endoscopy',
                url: imageSlots['homepage.expertise.endoscopy'] || '/uploads/advanced-endoscopy-premium.jpg',
              },
              {
                key: 'homepage.expertise.gastro',
                page: 'Homepage',
                section: 'Clinical Expertise — Gastroenterology',
                url: imageSlots['homepage.expertise.gastro'] || '/uploads/gastroenterology-premium.png',
              },
              {
                key: 'homepage.expertise.metabolic',
                page: 'Homepage',
                section: 'Clinical Expertise — Weight & Metabolic Care',
                url: imageSlots['homepage.expertise.metabolic'] || '/uploads/weight-metabolic-care-premium.png',
              },
            ].map((slot) => (
              <div
                key={slot.key}
                className="bg-white rounded-2xl border border-gray-200 overflow-hidden flex flex-col"
              >
                <div className="aspect-[16/9] bg-gray-100 overflow-hidden flex items-center justify-center">
                  <img
                    src={slot.url}
                    alt={slot.section}
                    className="w-full h-full object-contain"
                    loading="lazy"
                  />
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <p className="text-[10.5px] font-bold uppercase tracking-wider text-[#087F70]">
                      {slot.page}
                    </p>
                    <h4 className="text-sm font-semibold text-gray-900 mt-0.5">{slot.section}</h4>
                    <p className="text-[11px] font-mono text-gray-400 truncate mt-1">{slot.url}</p>
                  </div>
                  <div className="flex items-center gap-2 pt-1">
                    <button
                      type="button"
                      disabled={isUploading}
                      onClick={() => {
                        setReplacingSlotKey(slot.key);
                        replaceInputRef.current?.click();
                      }}
                      className="flex-1 py-1.5 px-3 rounded-lg bg-[#087F70] hover:bg-[#066B5E] text-xs font-semibold text-white flex items-center justify-center gap-1.5 disabled:opacity-50"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>Replace</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleCopyUrl(slot.url, slot.key)}
                      className="py-1.5 px-2.5 rounded-lg border border-gray-200 hover:bg-gray-50 text-xs font-medium text-gray-700"
                      title="Copy URL"
                    >
                      {copiedId === slot.key ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                    <a
                      href={slot.url}
                      target="_blank"
                      rel="noreferrer"
                      className="py-1.5 px-2.5 rounded-lg border border-gray-200 hover:bg-gray-50 text-xs font-medium text-gray-700"
                      title="Preview full size"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
      <>
      {/* Drag & Drop Hero Zone */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          handleUploadFiles(e.dataTransfer.files);
        }}
        className={`border-2 border-dashed rounded-3xl p-8 text-center transition-all bg-white shadow-sm ${
          dragOver
            ? 'border-[#0C9586] bg-[#0C9586]/5 scale-[0.99]'
            : 'border-gray-200 hover:border-gray-300'
        }`}
      >
        <div className="w-12 h-12 rounded-2xl bg-[#0C9586]/10 text-[#0C9586] mx-auto flex items-center justify-center mb-3">
          <Upload className="w-6 h-6" />
        </div>
        <h3 className="font-bold text-gray-800 text-base">Drag and drop images here to upload</h3>
        <p className="text-xs text-gray-500 mt-1">Supports PNG, JPG, JPEG, WebP and SVG files up to 10MB</p>
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="mt-4 px-4 py-2 rounded-xl bg-gray-50 hover:bg-gray-100 border border-gray-200 text-xs font-semibold text-gray-700 transition-all"
        >
          Or select files from your computer
        </button>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search assets by name or tag..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white"
          />
        </div>

        <div className="text-xs text-gray-500 font-medium self-end sm:self-center">
          Showing {filteredMedia.length} of {mediaLibrary.length} assets
        </div>
      </div>

      {/* Media Grid + Detail Side-drawer */}
      <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {/* Main Grid */}
        <div className="lg:col-span-2 xl:col-span-3">
          {filteredMedia.length === 0 ? (
            <div className="bg-white rounded-2xl p-12 border border-gray-100 text-center">
              <ImageIcon className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <h4 className="font-bold text-gray-700">No media assets found</h4>
              <p className="text-xs text-gray-400 mt-1">Upload files using the upload box above.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {filteredMedia.map((item) => {
                const isSelected = selectedItem?.id === item.id;
                return (
                  <div
                    key={item.id}
                    onClick={() => selectAsset(item)}
                    className={`group relative rounded-2xl border-2 overflow-hidden cursor-pointer transition-all bg-white shadow-sm flex flex-col aspect-square ${
                      isSelected
                        ? 'border-[#0C9586] ring-4 ring-[#0C9586]/15 scale-[0.98]'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <img
                      src={item.url}
                      alt={item.name || item.altText || 'Media asset'}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />

                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-2.5 text-white opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-between">
                      <span className="text-xs truncate font-medium max-w-[120px]">
                        {item.name || 'Asset'}
                      </span>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleCopyUrl(item.url, item.id);
                          }}
                          className="p-1 rounded bg-black/40 hover:bg-black/60 text-white transition-colors"
                          title="Copy Link"
                        >
                          {copiedId === item.id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setItemToDelete(item);
                          }}
                          className="p-1 rounded bg-red-600/80 hover:bg-red-600 text-white transition-colors"
                          title="Delete"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Selected Asset Info Drawer */}
        <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm h-fit space-y-5">
          <h3 className="font-bold text-gray-900 text-base flex items-center gap-2">
            <Info className="w-4 h-4 text-[#0C9586]" />
            <span>Asset Inspector</span>
          </h3>

          {selectedItem ? (
            <div className="space-y-4">
              <div className="rounded-2xl overflow-hidden border border-gray-100 bg-gray-50 aspect-video flex items-center justify-center">
                <img
                  src={selectedItem.url}
                  alt={selectedItem.name || 'Media asset'}
                  onLoad={(e) =>
                    setDimensions({
                      w: e.currentTarget.naturalWidth,
                      h: e.currentTarget.naturalHeight,
                    })
                  }
                  className="max-h-full max-w-full object-contain"
                />
              </div>

              <div>
                <h4 className="font-bold text-gray-900 text-sm">{selectedItem.name || 'Image File'}</h4>
                <p className="text-xs text-gray-400 mt-0.5">Uploaded {selectedItem.uploadedAt || 'Recently'}</p>
              </div>

              <div className="space-y-2 text-xs text-gray-600 bg-gray-50 p-3.5 rounded-xl border border-gray-100">
                <div className="flex justify-between">
                  <span className="text-gray-400">File Type:</span>
                  <span className="font-medium">{selectedItem.type?.toUpperCase() || 'IMAGE'}</span>
                </div>
                {selectedItem.size && (
                  <div className="flex justify-between">
                    <span className="text-gray-400">File Size:</span>
                    <span className="font-medium">{selectedItem.size}</span>
                  </div>
                )}
                {dimensions && (
                  <div className="flex justify-between">
                    <span className="text-gray-400">Dimensions:</span>
                    <span className="font-medium">{dimensions.w} × {dimensions.h} px</span>
                  </div>
                )}
              </div>

              {/* Used On */}
              {(() => {
                const usages = getUsages(selectedItem.url);
                return (
                  <div className="space-y-1.5 text-xs bg-emerald-50/60 border border-emerald-100 p-3 rounded-xl">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-800">
                      Used On ({usages.length})
                    </p>
                    {usages.length > 0 ? (
                      <ul className="space-y-1 text-emerald-900">
                        {usages.map((u) => (
                          <li key={u}>• {u}</li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-gray-500">Not currently referenced on live pages.</p>
                    )}
                  </div>
                );
              })()}

              {/* Editable Display Name, Alt Text & Tags */}
              <div className="space-y-2.5 pt-1">
                <div>
                  <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">Display Name</label>
                  <input
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="mt-1 w-full px-3 py-2 text-xs bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">Alt Text</label>
                  <input
                    type="text"
                    value={editAlt}
                    onChange={(e) => setEditAlt(e.target.value)}
                    placeholder="Describe this image for accessibility"
                    className="mt-1 w-full px-3 py-2 text-xs bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">Tags (comma-separated)</label>
                  <input
                    type="text"
                    value={editTags}
                    onChange={(e) => setEditTags(e.target.value)}
                    placeholder="hero, liver, endoscopy"
                    className="mt-1 w-full px-3 py-2 text-xs bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white"
                  />
                </div>
                <button
                  type="button"
                  onClick={handleSaveMeta}
                  className="w-full py-2 px-3 rounded-xl bg-[#0C9586] hover:bg-[#0A8577] text-white text-xs font-semibold transition-colors"
                >
                  Save Details
                </button>
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">Asset URL</label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    readOnly
                    value={selectedItem.url}
                    className="flex-1 px-3 py-2 text-xs bg-gray-50 border border-gray-200 rounded-xl font-mono text-gray-600 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => handleCopyUrl(selectedItem.url, selectedItem.id)}
                    className="p-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 transition-colors shrink-0"
                    title="Copy URL"
                  >
                    {copiedId === selectedItem.id ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="pt-2 flex flex-col gap-2">
                <a
                  href={selectedItem.url}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-2 px-3 rounded-xl border border-gray-200 hover:bg-gray-50 text-xs font-semibold text-gray-700 flex items-center justify-center gap-1.5 transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Open Full Size</span>
                </a>
                <button
                  type="button"
                  onClick={() => setItemToDelete(selectedItem)}
                  className="w-full py-2 px-3 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Delete Asset</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="py-8 text-center text-gray-400 text-xs">
              Click any image in the grid to inspect details and copy link.
            </div>
          )}
        </div>
      </div>
      </>
      )}

      <ConfirmDialog
        isOpen={Boolean(itemToDelete)}
        title="Delete Media File?"
        message={(() => {
          const usages = itemToDelete ? getUsages(itemToDelete.url) : [];
          if (usages.length > 0) {
            return `WARNING: "${itemToDelete?.name || 'this asset'}" is currently used on: ${usages.join(', ')}. Deleting it will break those live images. Are you sure?`;
          }
          return `Are you sure you want to permanently delete "${itemToDelete?.name || 'this asset'}"?`;
        })()}
        confirmLabel="Yes, Delete"
        onConfirm={() => {
          if (itemToDelete) {
            deleteMediaItem(itemToDelete.id);
            if (selectedItem?.id === itemToDelete.id) {
              setSelectedItem(null);
            }
            setItemToDelete(null);
          }
        }}
        onCancel={() => setItemToDelete(null)}
      />
    </div>
  );
};
