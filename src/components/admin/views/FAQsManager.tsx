import React, { useState } from 'react';
import { useCMS } from '../../../context/CMSContext';
import { Plus, Edit2, Trash2, Save, Search, X } from 'lucide-react';
import { FAQItem } from '../../../types';
import { ConfirmDialog } from '../ConfirmDialog';

export const FAQsManager: React.FC = () => {
  const { faqs, setFaqs, saveToServer, isSaving } = useCMS();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [editingFAQ, setEditingFAQ] = useState<FAQItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<FAQItem | null>(null);

  const categories: FAQItem['category'][] = ['General', 'Liver Care', 'Endoscopy & Procedures', 'Appointments'];

  const filteredFAQs = faqs.filter((f) => {
    const matchesSearch = (f.question + f.answer).toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCat = selectedCategory === 'all' || f.category.toLowerCase() === selectedCategory.toLowerCase();
    return matchesSearch && matchesCat;
  });

  const handleCreateNew = () => {
    const newFAQ: FAQItem = {
      id: `faq-${Date.now().toString().slice(-4)}`,
      question: '',
      answer: '',
      category: 'General',
      order: faqs.length + 1,
    };
    setEditingFAQ(newFAQ);
    setIsModalOpen(true);
  };

  const handleSaveModal = (item: FAQItem) => {
    setFaqs((prev) => {
      const exists = prev.some((f) => f.id === item.id);
      if (exists) {
        return prev.map((f) => (f.id === item.id ? item : f));
      }
      return [item, ...prev];
    });
    setIsModalOpen(false);
    setEditingFAQ(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-gray-100">
        <div>
          <h1 className="text-2xl font-heading font-bold text-gray-900 tracking-tight">Frequently Asked Questions</h1>
          <p className="text-sm text-gray-500 mt-1">
            Address patient concerns regarding liver diseases, endoscopy fasting, OPD scheduling, and follow-ups.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleCreateNew}
            className="px-4 py-2.5 rounded-xl bg-gray-900 hover:bg-black text-white font-semibold text-sm transition-all flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span>Add FAQ</span>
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

      <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search FAQs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
              selectedCategory === 'all'
                ? 'bg-[#0C9586] text-white'
                : 'bg-gray-100 hover:bg-gray-200 text-gray-600'
            }`}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
                selectedCategory === cat
                  ? 'bg-[#0C9586] text-white'
                  : 'bg-gray-100 hover:bg-gray-200 text-gray-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {filteredFAQs.map((item, index) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm flex items-start justify-between gap-4 hover:border-gray-200 transition-colors"
          >
            <div className="space-y-1.5 flex-1">
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-full bg-[#0C9586]/10 text-[#0C9586] font-bold text-xs flex items-center justify-center shrink-0">
                  {index + 1}
                </span>
                <span className="text-xs font-bold text-[#D5A34F] uppercase tracking-wider">
                  {item.category}
                </span>
              </div>
              <h3 className="font-bold text-gray-900 text-base">{item.question}</h3>
              <p className="text-xs text-gray-600 leading-relaxed pt-1">{item.answer}</p>
            </div>

            <div className="flex items-center gap-1 shrink-0 pt-1">
              <button
                type="button"
                onClick={() => {
                  setEditingFAQ(item);
                  setIsModalOpen(true);
                }}
                className="p-2 text-gray-400 hover:text-[#0C9586] rounded-xl hover:bg-gray-100 transition-colors"
                title="Edit FAQ"
              >
                <Edit2 className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setItemToDelete(item)}
                className="p-2 text-gray-400 hover:text-red-600 rounded-xl hover:bg-red-50 transition-colors"
                title="Delete FAQ"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Edit Modal */}
      {isModalOpen && editingFAQ && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-xl max-h-[90vh] bg-white rounded-3xl shadow-2xl border border-gray-100 flex flex-col overflow-hidden">
            <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
              <h3 className="font-bold text-gray-900 text-lg">
                {editingFAQ.question ? 'Edit FAQ' : 'Add New FAQ'}
              </h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="text-gray-400 hover:text-gray-600 p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Category</label>
                <select
                  value={editingFAQ.category}
                  onChange={(e) => setEditingFAQ({ ...editingFAQ, category: e.target.value as any })}
                  className="w-full px-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white"
                >
                  <option value="General">General</option>
                  <option value="Liver Care">Liver Care</option>
                  <option value="Endoscopy & Procedures">Endoscopy & Procedures</option>
                  <option value="Appointments">Appointments</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Question</label>
                <input
                  type="text"
                  value={editingFAQ.question}
                  onChange={(e) => setEditingFAQ({ ...editingFAQ, question: e.target.value })}
                  className="w-full px-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white font-semibold"
                  placeholder="e.g. How do I prepare for an upper endoscopy?"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Clinical Answer</label>
                <textarea
                  rows={4}
                  value={editingFAQ.answer}
                  onChange={(e) => setEditingFAQ({ ...editingFAQ, answer: e.target.value })}
                  className="w-full px-4 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white leading-relaxed"
                  placeholder="Provide clear, concise clinical instructions..."
                />
              </div>
            </div>

            <div className="p-4 bg-gray-50 border-t border-gray-100 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-xl transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => handleSaveModal(editingFAQ)}
                className="px-5 py-2 text-sm font-semibold text-white bg-[#0C9586] hover:bg-[#0A8577] rounded-xl shadow-sm transition-all"
              >
                Save FAQ
              </button>
            </div>
          </div>
        </div>
      )}

      <ConfirmDialog
        isOpen={Boolean(itemToDelete)}
        title="Delete FAQ?"
        message={`Are you sure you want to remove the question "${itemToDelete?.question}"?`}
        confirmLabel="Yes, Delete FAQ"
        onConfirm={() => {
          if (itemToDelete) {
            setFaqs((prev) => prev.filter((f) => f.id !== itemToDelete.id));
            setItemToDelete(null);
          }
        }}
        onCancel={() => setItemToDelete(null)}
      />
    </div>
  );
};
