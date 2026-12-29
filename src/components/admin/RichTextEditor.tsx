import React, { useState, useRef, useEffect } from 'react';
import {
  Bold,
  Italic,
  Heading1,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  Quote,
  Link as LinkIcon,
  Image as ImageIcon,
  Code,
  Eye,
  Undo,
  Redo,
} from 'lucide-react';
import { MediaPickerModal } from './MediaPickerModal';

interface RichTextEditorProps {
  value: string;
  onChange: (content: string) => void;
  label?: string;
  placeholder?: string;
  minHeight?: string;
}

export const RichTextEditor: React.FC<RichTextEditorProps> = ({
  value,
  onChange,
  label,
  placeholder = 'Write clinical insights or patient instructions here...',
  minHeight = '280px',
}) => {
  const [showHtml, setShowHtml] = useState(false);
  const [isMediaModalOpen, setIsMediaModalOpen] = useState(false);
  const editorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (editorRef.current && editorRef.current.innerHTML !== value) {
      if (!showHtml) {
        editorRef.current.innerHTML = value || '';
      }
    }
  }, [value, showHtml]);

  const handleInput = () => {
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML);
    }
  };

  const exec = (command: string, arg?: string) => {
    document.execCommand(command, false, arg);
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML);
    }
  };

  const handleAddLink = () => {
    const url = prompt('Enter Web Link URL (e.g. https://...):');
    if (url) {
      exec('createLink', url);
    }
  };

  const handleInsertImage = (url: string) => {
    exec('insertImage', url);
  };

  return (
    <div className="space-y-1.5">
      {label && <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider">{label}</label>}

      <div className="rounded-2xl border border-gray-200 overflow-hidden bg-white shadow-sm focus-within:border-[#0C9586] focus-within:ring-2 focus-within:ring-[#0C9586]/10 transition-all">
        {/* Toolbar */}
        <div className="bg-gray-50/80 px-3 py-2 border-b border-gray-100 flex flex-wrap items-center gap-1">
          <button
            type="button"
            onClick={() => exec('bold')}
            className="p-1.5 rounded-lg hover:bg-gray-200/80 text-gray-700 transition-colors"
            title="Bold"
          >
            <Bold className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => exec('italic')}
            className="p-1.5 rounded-lg hover:bg-gray-200/80 text-gray-700 transition-colors"
            title="Italic"
          >
            <Italic className="w-4 h-4" />
          </button>

          <span className="w-px h-5 bg-gray-200 mx-1" />

          <button
            type="button"
            onClick={() => exec('formatBlock', '<h1>')}
            className="p-1.5 rounded-lg hover:bg-gray-200/80 text-gray-700 transition-colors"
            title="Heading 1"
          >
            <Heading1 className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => exec('formatBlock', '<h2>')}
            className="p-1.5 rounded-lg hover:bg-gray-200/80 text-gray-700 transition-colors"
            title="Heading 2"
          >
            <Heading2 className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => exec('formatBlock', '<h3>')}
            className="p-1.5 rounded-lg hover:bg-gray-200/80 text-gray-700 transition-colors"
            title="Heading 3"
          >
            <Heading3 className="w-4 h-4" />
          </button>

          <span className="w-px h-5 bg-gray-200 mx-1" />

          <button
            type="button"
            onClick={() => exec('insertUnorderedList')}
            className="p-1.5 rounded-lg hover:bg-gray-200/80 text-gray-700 transition-colors"
            title="Bullet List"
          >
            <List className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => exec('insertOrderedList')}
            className="p-1.5 rounded-lg hover:bg-gray-200/80 text-gray-700 transition-colors"
            title="Numbered List"
          >
            <ListOrdered className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => exec('formatBlock', '<blockquote>')}
            className="p-1.5 rounded-lg hover:bg-gray-200/80 text-gray-700 transition-colors"
            title="Blockquote"
          >
            <Quote className="w-4 h-4" />
          </button>

          <span className="w-px h-5 bg-gray-200 mx-1" />

          <button
            type="button"
            onClick={handleAddLink}
            className="p-1.5 rounded-lg hover:bg-gray-200/80 text-gray-700 transition-colors"
            title="Add Link"
          >
            <LinkIcon className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setIsMediaModalOpen(true)}
            className="p-1.5 rounded-lg hover:bg-[#0C9586]/10 text-[#0C9586] transition-colors flex items-center gap-1 text-xs font-semibold px-2"
            title="Insert Image from Device or Library"
          >
            <ImageIcon className="w-4 h-4" />
            <span>Image</span>
          </button>

          <span className="w-px h-5 bg-gray-200 mx-1" />

          <button
            type="button"
            onClick={() => exec('undo')}
            className="p-1.5 rounded-lg hover:bg-gray-200/80 text-gray-700 transition-colors"
            title="Undo"
          >
            <Undo className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => exec('redo')}
            className="p-1.5 rounded-lg hover:bg-gray-200/80 text-gray-700 transition-colors"
            title="Redo"
          >
            <Redo className="w-4 h-4" />
          </button>

          <div className="ml-auto flex items-center gap-1">
            <button
              type="button"
              onClick={() => setShowHtml(!showHtml)}
              className={`p-1.5 rounded-lg text-xs font-medium flex items-center gap-1 px-2.5 transition-colors ${
                showHtml
                  ? 'bg-[#0C9586] text-white'
                  : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
              }`}
            >
              {showHtml ? (
                <>
                  <Eye className="w-3.5 h-3.5" />
                  <span>Visual</span>
                </>
              ) : (
                <>
                  <Code className="w-3.5 h-3.5" />
                  <span>HTML</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Editor Area */}
        {showHtml ? (
          <textarea
            value={value}
            onChange={(e) => onChange(e.target.value)}
            style={{ minHeight }}
            className="w-full p-4 font-mono text-xs text-gray-800 bg-gray-50 focus:outline-none focus:bg-white resize-y"
            placeholder="Edit raw HTML..."
          />
        ) : (
          <div
            ref={editorRef}
            contentEditable
            onInput={handleInput}
            onBlur={handleInput}
            style={{ minHeight }}
            className="p-4 focus:outline-none text-gray-800 prose prose-sm max-w-none prose-emerald prose-headings:font-bold prose-a:text-[#0C9586]"
            data-placeholder={placeholder}
          />
        )}
      </div>

      <MediaPickerModal
        isOpen={isMediaModalOpen}
        onClose={() => setIsMediaModalOpen(false)}
        onSelect={handleInsertImage}
        title="Insert Image into Article"
      />
    </div>
  );
};
