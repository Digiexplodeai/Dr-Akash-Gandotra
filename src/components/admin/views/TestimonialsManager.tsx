import React, { useState } from 'react';
import { useCMS } from '../../../context/CMSContext';
import { Plus, Edit2, Trash2, Save, Star, CheckCircle, X } from 'lucide-react';
import { TestimonialItem } from '../../../types';
import { ConfirmDialog } from '../ConfirmDialog';

export const TestimonialsManager: React.FC = () => {
  const { testimonials, setTestimonials, saveToServer, isSaving } = useCMS();
  const [editingItem, setEditingItem] = useState<TestimonialItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<TestimonialItem | null>(null);

  const handleCreateNew = () => {
    const newItem: TestimonialItem = {
      id: `test-${Date.now().toString().slice(-4)}`,
      patientName: '',
      conditionCare: 'Fatty Liver & Metabolic Care',
      review: '',
      rating: 5,
      date: new Date().toISOString().split('T')[0],
      verified: true,
      featured: true,
    };
    setEditingItem(newItem);
    setIsModalOpen(true);
  };

  const handleSaveModal = (item: TestimonialItem) => {
    setTestimonials((prev) => {
      const exists = prev.some((t) => t.id === item.id);
      if (exists) {
        return prev.map((t) => (t.id === item.id ? item : t));
      }
      return [item, ...prev];
    });
    setIsModalOpen(false);
    setEditingItem(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-gray-100">
        <div>
          <h1 className="text-2xl font-heading font-bold text-gray-900 tracking-tight">Patient Reviews & Testimonials</h1>
          <p className="text-sm text-gray-500 mt-1">
            Display genuine patient feedback regarding liver treatments, endoscopy comfort, and compassionate care.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleCreateNew}
            className="px-4 py-2.5 rounded-xl bg-gray-900 hover:bg-black text-white font-semibold text-sm transition-all flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span>Add Review</span>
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

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {testimonials.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1 text-amber-400">
                  {Array.from({ length: item.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                {item.verified && (
                  <span className="flex items-center gap-1 text-[11px] font-bold text-[#0C9586]">
                    <CheckCircle className="w-3.5 h-3.5" />
                    <span>Verified</span>
                  </span>
                )}
              </div>

              <p className="text-xs text-gray-600 leading-relaxed italic line-clamp-4">
                "{item.review}"
              </p>

              <div className="pt-2">
                <h4 className="font-bold text-gray-900 text-sm">{item.patientName}</h4>
                <p className="text-xs text-[#D5A34F] font-semibold">{item.conditionCare}</p>
                <p className="text-[10px] text-gray-400 mt-0.5">{item.date}</p>
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-gray-100 flex items-center justify-between">
              <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${item.featured ? 'bg-emerald-50 text-emerald-700' : 'text-gray-400'}`}>
                {item.featured ? 'Featured on Home' : 'Standard'}
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setEditingItem(item);
                    setIsModalOpen(true);
                  }}
                  className="p-2 text-gray-600 hover:text-[#0C9586] hover:bg-[#0C9586]/10 rounded-xl transition-colors"
                  title="Edit review"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setItemToDelete(item)}
                  className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors"
                  title="Delete review"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Edit Modal */}
      {isModalOpen && editingItem && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-gray-100 flex flex-col overflow-hidden">
            <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
              <h3 className="font-bold text-gray-900 text-base">
                {editingItem.patientName ? `Edit: ${editingItem.patientName}` : 'Add Patient Review'}
              </h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="text-gray-400 hover:text-gray-600 p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Patient Name / Initials</label>
                <input
                  type="text"
                  value={editingItem.patientName}
                  onChange={(e) => setEditingItem({ ...editingItem, patientName: e.target.value })}
                  className="w-full px-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white font-semibold"
                  placeholder="e.g. Ramesh K. or Simranjit Singh"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Treatment / Care Category</label>
                <input
                  type="text"
                  value={editingItem.conditionCare}
                  onChange={(e) => setEditingItem({ ...editingItem, conditionCare: e.target.value })}
                  className="w-full px-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white"
                  placeholder="e.g. Fatty Liver Recovery & FibroScan"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Rating</label>
                  <select
                    value={editingItem.rating}
                    onChange={(e) => setEditingItem({ ...editingItem, rating: Number(e.target.value) })}
                    className="w-full px-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white"
                  >
                    <option value={5}>5 Stars</option>
                    <option value={4}>4 Stars</option>
                    <option value={3}>3 Stars</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Date</label>
                  <input
                    type="date"
                    value={editingItem.date}
                    onChange={(e) => setEditingItem({ ...editingItem, date: e.target.value })}
                    className="w-full px-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Patient Testimonial Text</label>
                <textarea
                  rows={4}
                  value={editingItem.review}
                  onChange={(e) => setEditingItem({ ...editingItem, review: e.target.value })}
                  className="w-full px-4 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white leading-relaxed"
                  placeholder="Feedback describing consultation, diagnosis, and care experience..."
                />
              </div>

              <div className="flex items-center gap-6 pt-2">
                <label className="flex items-center gap-2 text-xs font-semibold text-gray-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editingItem.featured}
                    onChange={(e) => setEditingItem({ ...editingItem, featured: e.target.checked })}
                    className="w-4 h-4 text-[#0C9586] rounded"
                  />
                  <span>Show in Homepage Carousel</span>
                </label>

                <label className="flex items-center gap-2 text-xs font-semibold text-gray-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editingItem.verified}
                    onChange={(e) => setEditingItem({ ...editingItem, verified: e.target.checked })}
                    className="w-4 h-4 text-[#0C9586] rounded"
                  />
                  <span>Verified Patient Badge</span>
                </label>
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
                onClick={() => handleSaveModal(editingItem)}
                className="px-5 py-2 text-sm font-semibold text-white bg-[#0C9586] hover:bg-[#0A8577] rounded-xl shadow-sm transition-all"
              >
                Save Review
              </button>
            </div>
          </div>
        </div>
      )}

      <ConfirmDialog
        isOpen={Boolean(itemToDelete)}
        title="Delete Patient Review?"
        message={`Are you sure you want to remove the review by "${itemToDelete?.patientName}"?`}
        confirmLabel="Yes, Delete"
        onConfirm={() => {
          if (itemToDelete) {
            setTestimonials((prev) => prev.filter((t) => t.id !== itemToDelete.id));
            setItemToDelete(null);
          }
        }}
        onCancel={() => setItemToDelete(null)}
      />
    </div>
  );
};
