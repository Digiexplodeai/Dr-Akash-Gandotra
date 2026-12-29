import React, { useState } from 'react';
import { useCMS } from '../../../context/CMSContext';
import { Plus, Edit2, Trash2, Save, Search, Calendar, FileText, X } from 'lucide-react';
import { BlogPost } from '../../../types';
import { RichTextEditor } from '../RichTextEditor';
import { ImageUploader } from '../ImageUploader';
import { ConfirmDialog } from '../ConfirmDialog';

export const BlogsManager: React.FC = () => {
  const { blogs, saveBlog, deleteBlog, saveToServer, isSaving, doctorProfile } = useCMS();
  const [searchQuery, setSearchQuery] = useState('');
  const [editingBlog, setEditingBlog] = useState<BlogPost | null>(null);
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<BlogPost | null>(null);

  const filteredBlogs = blogs.filter((b) =>
    (b.title + b.category + b.excerpt).toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCreateNew = () => {
    const newPost: BlogPost = {
      id: `post-${Date.now().toString().slice(-4)}`,
      title: '',
      slug: '',
      category: 'Liver Health',
      excerpt: '',
      content: '<h2>Introduction</h2><p>Provide evidence-based clinical guidance...</p>',
      date: new Date().toISOString().split('T')[0],
      readTime: '4 min read',
      author: doctorProfile.name,
      authorRole: 'DM Hepatology (PGIMER)',
      coverImage: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=1200',
      tags: ['Liver Care', 'Prevention'],
      status: 'published',
      featured: false,
      seoTitle: '',
      seoDescription: '',
    };
    setEditingBlog(newPost);
    setIsEditorOpen(true);
  };

  const handleSavePost = (post: BlogPost) => {
    saveBlog(post);
    setIsEditorOpen(false);
    setEditingBlog(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-gray-100">
        <div>
          <h1 className="text-2xl font-heading font-bold text-gray-900 tracking-tight">Blog & Medical Insights</h1>
          <p className="text-sm text-gray-500 mt-1">
            Publish educational liver care articles, dietary guides, endoscopy patient tips, and research updates.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleCreateNew}
            className="px-4 py-2.5 rounded-xl bg-gray-900 hover:bg-black text-white font-semibold text-sm transition-all flex items-center gap-2 shadow-sm"
          >
            <Plus className="w-4 h-4" />
            <span>Write New Article</span>
          </button>
          <button
            type="button"
            disabled={isSaving}
            onClick={() => saveToServer()}
            className="px-5 py-2.5 rounded-xl bg-[#0C9586] hover:bg-[#0A8577] text-white font-semibold text-sm shadow-md shadow-[#0C9586]/20 transition-all flex items-center gap-2 disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            <span>{isSaving ? 'Saving...' : 'Save & Publish Live'}</span>
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search articles by title, topic..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white"
          />
        </div>
        <div className="text-xs text-gray-400 font-medium">Total: {blogs.length} articles</div>
      </div>

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredBlogs.map((blog) => (
          <div
            key={blog.id}
            className="bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col group"
          >
            <div className="relative h-44 overflow-hidden bg-gray-100">
              <img
                src={blog.coverImage}
                alt={blog.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute top-3 left-3">
                <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-white/95 text-[#0C9586] shadow">
                  {blog.category}
                </span>
              </div>
              <div className="absolute top-3 right-3">
                <span
                  className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase shadow ${
                    blog.status === 'published' ? 'bg-emerald-500 text-white' : 'bg-gray-700 text-white'
                  }`}
                >
                  {blog.status}
                </span>
              </div>
            </div>

            <div className="p-5 flex-1 flex flex-col">
              <div className="flex items-center gap-2 text-xs text-gray-400 mb-2">
                <Calendar className="w-3.5 h-3.5" />
                <span>{blog.date}</span>
                <span>•</span>
                <span>{blog.readTime}</span>
              </div>

              <h3 className="font-bold text-gray-900 text-base leading-snug line-clamp-2 mb-2">{blog.title}</h3>
              <p className="text-xs text-gray-500 line-clamp-2 mb-4 flex-1">{blog.excerpt}</p>

              <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
                <span className="text-[11px] text-gray-400 truncate max-w-[140px]">{blog.author}</span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setEditingBlog(blog);
                      setIsEditorOpen(true);
                    }}
                    className="p-2 rounded-xl text-gray-600 hover:text-[#0C9586] hover:bg-[#0C9586]/10 transition-colors"
                    title="Edit article"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setItemToDelete(blog)}
                    className="p-2 rounded-xl text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                    title="Delete article"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Editor Modal */}
      {isEditorOpen && editingBlog && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-4xl max-h-[92vh] bg-white rounded-3xl shadow-2xl border border-gray-100 flex flex-col overflow-hidden">
            <div className="p-5 border-b border-gray-100 flex items-center justify-between bg-[#FBFDFB]">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#0C9586]/10 text-[#0C9586] flex items-center justify-center">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-base">
                    {editingBlog.title ? `Edit: ${editingBlog.title.slice(0, 32)}...` : 'Compose Clinical Article'}
                  </h3>
                  <p className="text-xs text-gray-400">Featured banner, formatted narrative, and clinical advice</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsEditorOpen(false)}
                className="text-gray-400 hover:text-gray-600 p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-6">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Article Headline</label>
                <input
                  type="text"
                  value={editingBlog.title}
                  onChange={(e) =>
                    setEditingBlog({
                      ...editingBlog,
                      title: e.target.value,
                      slug: e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
                    })
                  }
                  className="w-full px-4 py-2.5 text-base font-bold bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white"
                  placeholder="e.g. Fatty Liver Disease: Reversible Signs & Modern Management"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Category</label>
                  <select
                    value={editingBlog.category}
                    onChange={(e) => setEditingBlog({ ...editingBlog, category: e.target.value as any })}
                    className="w-full px-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white"
                  >
                    <option value="Liver Health">Liver Health</option>
                    <option value="Fatty Liver">Fatty Liver</option>
                    <option value="Digestive Health">Digestive Health</option>
                    <option value="Acidity & GERD">Acidity & GERD</option>
                    <option value="Endoscopy">Endoscopy</option>
                    <option value="Preventive">Preventive</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Estimated Read Time</label>
                  <input
                    type="text"
                    value={editingBlog.readTime}
                    onChange={(e) => setEditingBlog({ ...editingBlog, readTime: e.target.value })}
                    className="w-full px-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white"
                    placeholder="5 min read"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Publish Date</label>
                  <input
                    type="date"
                    value={editingBlog.date}
                    onChange={(e) => setEditingBlog({ ...editingBlog, date: e.target.value })}
                    className="w-full px-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white"
                  />
                </div>
              </div>

              <ImageUploader
                label="Featured Banner Photo"
                value={editingBlog.coverImage}
                onChange={(url) => setEditingBlog({ ...editingBlog, coverImage: url })}
                helperText="Upload cover image directly from device or select from library"
                aspectRatio="video"
              />

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Excerpt / Summary</label>
                <textarea
                  rows={2}
                  value={editingBlog.excerpt}
                  onChange={(e) => setEditingBlog({ ...editingBlog, excerpt: e.target.value })}
                  className="w-full px-4 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white"
                />
              </div>

              <RichTextEditor
                label="Article Body Content"
                value={editingBlog.content}
                onChange={(content) => setEditingBlog({ ...editingBlog, content })}
                placeholder="Write the clinical insights here..."
                minHeight="320px"
              />

              <div className="pt-2 flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-gray-100">
                <div>
                  <span className="text-sm font-bold text-gray-900 block">Published Status</span>
                  <span className="text-xs text-gray-400">
                    Live articles appear on the public /blog listing and health portal.
                  </span>
                </div>
                <select
                  value={editingBlog.status}
                  onChange={(e) => setEditingBlog({ ...editingBlog, status: e.target.value as any })}
                  className="px-3 py-1.5 rounded-xl bg-white border border-gray-200 text-xs font-bold text-gray-800"
                >
                  <option value="published">Published</option>
                  <option value="draft">Draft</option>
                  <option value="scheduled">Scheduled</option>
                </select>
              </div>
            </div>

            <div className="p-4 bg-gray-50 border-t border-gray-100 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setIsEditorOpen(false)}
                className="px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-xl transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => handleSavePost(editingBlog)}
                className="px-5 py-2 text-sm font-semibold text-white bg-[#0C9586] hover:bg-[#0A8577] rounded-xl shadow-sm transition-all"
              >
                Save Article
              </button>
            </div>
          </div>
        </div>
      )}

      <ConfirmDialog
        isOpen={Boolean(itemToDelete)}
        title="Delete Article?"
        message={`Are you sure you want to permanently delete "${itemToDelete?.title}"?`}
        confirmLabel="Yes, Delete Article"
        onConfirm={() => {
          if (itemToDelete) {
            deleteBlog(itemToDelete.id);
            setItemToDelete(null);
          }
        }}
        onCancel={() => setItemToDelete(null)}
      />
    </div>
  );
};
