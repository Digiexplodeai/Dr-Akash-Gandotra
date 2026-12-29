import React, { useState } from 'react';
import { useCMS } from '../../context/CMSContext';
import { X, Upload, Search, Check, Image as ImageIcon, Trash2 } from 'lucide-react';
import { MediaItem } from '../../types';

interface MediaPickerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (url: string, mediaItem?: MediaItem) => void;
  title?: string;
}

export const MediaPickerModal: React.FC<MediaPickerModalProps> = ({
  isOpen,
  onClose,
  onSelect,
  title = 'Select Image from Media Library',
}) => {
  const { mediaLibrary, uploadImageFile, deleteMediaItem } = useCMS();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedUrl, setSelectedUrl] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  if (!isOpen) return null;

  const filteredMedia = mediaLibrary.filter((m) =>
    (m.name || m.altText || m.url).toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    const file = files[0];

    setIsUploading(true);
    setUploadError(null);
    try {
      const res = await uploadImageFile(file);
      if (res.success && res.url) {
        setSelectedUrl(res.url);
      } else {
        setUploadError(res.error || 'Upload failed');
      }
    } catch (err: any) {
      setUploadError(err.message || 'Upload failed');
    } finally {
      setIsUploading(false);
    }
  };

  const handleConfirmSelect = () => {
    if (selectedUrl) {
      const matched = mediaLibrary.find((m) => m.url === selectedUrl);
      onSelect(selectedUrl, matched);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-150">
      <div className="w-full max-w-4xl max-h-[88vh] bg-white rounded-2xl shadow-2xl border border-gray-100 flex flex-col overflow-hidden animate-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="p-5 border-b border-gray-100 flex items-center justify-between bg-[#FBFDFB]">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#0C9586]/10 text-[#0C9586] flex items-center justify-center">
              <ImageIcon className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 text-base">{title}</h3>
              <p className="text-xs text-gray-500">Pick from existing assets or upload directly from your device</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600 flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Toolbar & Search */}
        <div className="p-4 border-b border-gray-100 bg-white flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search images by name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white"
            />
          </div>

          <label className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2 bg-[#0C9586] hover:bg-[#0A8577] text-white rounded-xl text-sm font-semibold cursor-pointer shadow-sm shadow-[#0C9586]/20 transition-all">
            <Upload className="w-4 h-4" />
            <span>{isUploading ? 'Uploading to Server...' : 'Upload from Device'}</span>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              disabled={isUploading}
              onChange={handleFileUpload}
            />
          </label>
        </div>

        {uploadError && (
          <div className="mx-4 mt-3 px-4 py-2 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl">
            {uploadError}
          </div>
        )}

        {/* Image Grid */}
        <div className="flex-1 p-5 overflow-y-auto bg-gray-50/50">
          {filteredMedia.length === 0 ? (
            <div className="h-64 flex flex-col items-center justify-center text-center p-6 border-2 border-dashed border-gray-200 rounded-2xl bg-white">
              <ImageIcon className="w-12 h-12 text-gray-300 mb-2" />
              <p className="text-sm font-medium text-gray-700">No media found</p>
              <p className="text-xs text-gray-400 mt-1 max-w-xs">
                Upload photos from your computer or device using the button above.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {filteredMedia.map((item) => {
                const isSelected = selectedUrl === item.url;
                return (
                  <div
                    key={item.id}
                    onClick={() => setSelectedUrl(item.url)}
                    className={`group relative rounded-xl overflow-hidden border-2 cursor-pointer transition-all bg-white aspect-square flex flex-col shadow-sm ${
                      isSelected
                        ? 'border-[#0C9586] ring-4 ring-[#0C9586]/15 scale-[0.98]'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <img
                      src={item.url}
                      alt={item.name || item.altText || 'Media thumbnail'}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />

                    {isSelected && (
                      <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-[#0C9586] text-white flex items-center justify-center shadow-md">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                    )}

                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-2 text-white opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-between">
                      <span className="text-[11px] truncate font-medium">{item.name || 'Image'}</span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          if (confirm('Delete this media asset permanently?')) {
                            deleteMediaItem(item.id);
                          }
                        }}
                        className="p-1 hover:bg-red-500/80 rounded transition-colors text-white/80 hover:text-white"
                        title="Delete"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer actions */}
        <div className="p-4 border-t border-gray-100 bg-white flex items-center justify-between">
          <div className="text-xs text-gray-500">
            {selectedUrl ? (
              <span className="font-mono truncate max-w-sm block">Selected: {selectedUrl.slice(0, 45)}...</span>
            ) : (
              'Click an image to select it'
            )}
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-xl transition-colors"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={!selectedUrl}
              onClick={handleConfirmSelect}
              className="px-5 py-2 text-sm font-semibold text-white bg-[#0C9586] hover:bg-[#0A8577] disabled:opacity-40 disabled:pointer-events-none rounded-xl shadow-sm transition-all flex items-center gap-1.5"
            >
              <Check className="w-4 h-4" />
              <span>Use This Image</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
