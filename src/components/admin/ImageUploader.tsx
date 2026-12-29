import React, { useState, useRef } from 'react';
import { useCMS } from '../../context/CMSContext';
import { Upload, Image as ImageIcon, X, FolderOpen, Loader2, CheckCircle2, ShieldCheck } from 'lucide-react';
import { MediaPickerModal } from './MediaPickerModal';

interface ImageUploaderProps {
  value?: string;
  onChange: (url: string) => void;
  onPersistToDatabase?: (url: string) => Promise<boolean>;
  label?: string;
  helperText?: string;
  aspectRatio?: 'square' | 'video' | 'portrait' | 'auto';
  className?: string;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({
  value,
  onChange,
  onPersistToDatabase,
  label,
  helperText = 'PNG, JPG, WebP or SVG up to 10MB',
  aspectRatio = 'auto',
  className = '',
}) => {
  const { uploadImageFile, saveToServer } = useCMS();
  const [isUploading, setIsUploading] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const applyNewImage = async (url: string) => {
    if (onPersistToDatabase) {
      setStatusMessage('Saving URL to database...');
      const ok = await onPersistToDatabase(url);
      if (ok) {
        onChange(url);
        setStatusMessage('Saved to database!');
        setTimeout(() => setStatusMessage(null), 3000);
      } else {
        setStatusMessage(null);
        alert('Could not update image in database. Please check connection and try again.');
      }
    } else {
      onChange(url);
      saveToServer();
    }
  };

  const handleFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const file = files[0];
    if (!file.type.startsWith('image/')) {
      alert('Please select an image file (JPG, PNG, WebP, SVG).');
      return;
    }

    setIsUploading(true);
    setStatusMessage('Uploading to storage...');
    try {
      const res = await uploadImageFile(file);
      if (res.success && res.url) {
        await applyNewImage(res.url);
      } else {
        alert(res.error || 'Upload failed');
      }
    } catch (err: any) {
      alert(err.message || 'Upload failed');
    } finally {
      setIsUploading(false);
      setTimeout(() => setStatusMessage(null), 3000);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    handleFiles(e.dataTransfer.files);
  };

  const handleRemove = async () => {
    await applyNewImage('');
  };

  const getAspectClass = () => {
    switch (aspectRatio) {
      case 'square':
        return 'aspect-square max-w-[200px]';
      case 'video':
        return 'aspect-video max-w-[360px]';
      case 'portrait':
        return 'aspect-[3/4] max-w-[200px]';
      default:
        return 'h-44 max-w-sm';
    }
  };

  return (
    <div className={`space-y-1.5 ${className}`}>
      {label && <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider">{label}</label>}

      {value ? (
        <div className="relative group rounded-2xl border border-gray-200 overflow-hidden bg-gray-50 max-w-md shadow-sm">
          <div className={`${getAspectClass()} w-full flex items-center justify-center bg-pattern p-2`}>
            <img src={value} alt="Preview" className="w-full h-full object-contain rounded-xl" />
          </div>

          {/* Overlay controls */}
          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3 backdrop-blur-[2px]">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="px-3.5 py-2 rounded-xl bg-white text-gray-800 text-xs font-semibold hover:bg-gray-100 transition-all flex items-center gap-1.5 shadow"
            >
              <Upload className="w-3.5 h-3.5 text-[#0C9586]" />
              <span>Replace</span>
            </button>
            <button
              type="button"
              onClick={() => setIsPickerOpen(true)}
              className="px-3.5 py-2 rounded-xl bg-white/90 text-gray-800 text-xs font-semibold hover:bg-white transition-all flex items-center gap-1.5 shadow"
            >
              <FolderOpen className="w-3.5 h-3.5 text-[#D5A34F]" />
              <span>Library</span>
            </button>
            <button
              type="button"
              onClick={handleRemove}
              className="p-2 rounded-xl bg-red-600/90 text-white hover:bg-red-600 transition-all shadow"
              title="Remove image"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="px-3 py-1.5 bg-white border-t border-gray-100 flex items-center justify-between text-[11px] text-gray-500">
            <div className="flex items-center gap-1.5 truncate max-w-[260px]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#0C9586] shrink-0" />
              <span className="truncate font-mono">{value}</span>
            </div>
            <button
              type="button"
              onClick={handleRemove}
              className="text-red-500 hover:text-red-700 font-medium ml-2"
            >
              Remove
            </button>
          </div>
        </div>
      ) : (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
          className={`border-2 border-dashed rounded-2xl p-6 text-center transition-all max-w-md ${
            dragOver
              ? 'border-[#0C9586] bg-[#0C9586]/5'
              : 'border-gray-200 hover:border-gray-300 bg-gray-50/50'
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => handleFiles(e.target.files)}
          />

          <div className="w-12 h-12 mx-auto rounded-2xl bg-[#0C9586]/10 text-[#0C9586] flex items-center justify-center mb-3">
            {isUploading ? (
              <Loader2 className="w-6 h-6 animate-spin" />
            ) : (
              <ImageIcon className="w-6 h-6" />
            )}
          </div>

          {isUploading ? (
            <p className="text-sm font-semibold text-[#0C9586]">
              {statusMessage || 'Uploading file to server...'}
            </p>
          ) : (
            <>
              <p className="text-sm font-semibold text-gray-800">
                Drag & drop image here, or{' '}
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="text-[#0C9586] hover:underline font-bold"
                >
                  browse device
                </button>
              </p>
              <p className="text-xs text-gray-400 mt-1">{helperText}</p>

              <div className="mt-4 flex items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="px-4 py-1.5 rounded-xl bg-white border border-gray-200 hover:bg-gray-50 text-xs font-semibold text-gray-700 shadow-sm transition-all flex items-center gap-1.5"
                >
                  <Upload className="w-3.5 h-3.5 text-[#0C9586]" />
                  <span>Choose File</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsPickerOpen(true)}
                  className="px-4 py-1.5 rounded-xl bg-white border border-gray-200 hover:bg-gray-50 text-xs font-semibold text-gray-700 shadow-sm transition-all flex items-center gap-1.5"
                >
                  <FolderOpen className="w-3.5 h-3.5 text-[#D5A34F]" />
                  <span>From Library</span>
                </button>
              </div>
            </>
          )}
        </div>
      )}

      {statusMessage && !isUploading && (
        <div className="flex items-center gap-1.5 text-xs text-[#0C9586] font-medium pt-1">
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>{statusMessage}</span>
        </div>
      )}

      {/* Hidden file input for replacement */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => handleFiles(e.target.files)}
      />

      <MediaPickerModal
        isOpen={isPickerOpen}
        onClose={() => setIsPickerOpen(false)}
        onSelect={(url) => applyNewImage(url)}
        title={label ? `Select for ${label}` : 'Select Image'}
      />
    </div>
  );
};
