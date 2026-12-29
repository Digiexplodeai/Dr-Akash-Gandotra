import React, { useState } from 'react';
import { useCMS } from '../../../context/CMSContext';
import { Plus, Edit2, Trash2, Save, Stethoscope, X } from 'lucide-react';
import { ServiceItem } from '../../../types';
import { ConfirmDialog } from '../ConfirmDialog';

export const ServicesManager: React.FC = () => {
  const { services, setServices, saveToServer, isSaving } = useCMS();
  const [editingService, setEditingService] = useState<ServiceItem | null>(null);
  const [highlightsText, setHighlightsText] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<ServiceItem | null>(null);

  const handleCreateNew = () => {
    const newService: ServiceItem = {
      id: `srv-${Date.now().toString().slice(-4)}`,
      title: '',
      subtitle: 'Evidence-based clinical care',
      description: '',
      category: 'Hepatology',
      keyHighlights: ['Specialized assessment', 'Personalized treatment plan'],
      icon: 'Stethoscope',
      order: services.length + 1,
    };
    setEditingService(newService);
    setHighlightsText(newService.keyHighlights.join('\n'));
    setIsModalOpen(true);
  };

  const handleOpenEdit = (srv: ServiceItem) => {
    setEditingService(srv);
    setHighlightsText((srv.keyHighlights || []).join('\n'));
    setIsModalOpen(true);
  };

  const handleSaveModal = (item: ServiceItem) => {
    const updated: ServiceItem = {
      ...item,
      keyHighlights: highlightsText.split('\n').map((s) => s.trim()).filter(Boolean),
    };

    setServices((prev) => {
      const exists = prev.some((s) => s.id === updated.id);
      if (exists) {
        return prev.map((s) => (s.id === updated.id ? updated : s));
      }
      return [...prev, updated];
    });
    setIsModalOpen(false);
    setEditingService(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-gray-100">
        <div>
          <h1 className="text-2xl font-heading font-bold text-gray-900 tracking-tight">
            Clinical Services & Specialties
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Manage Hepatology, Gastroenterology, Endoscopy, and Specialized liver treatment offerings.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleCreateNew}
            className="px-4 py-2.5 rounded-xl bg-gray-900 hover:bg-black text-white font-semibold text-sm transition-all flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span>Add Service</span>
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
        {services.map((srv) => (
          <div
            key={srv.id}
            className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#0C9586]/10 text-[#0C9586]">
                  {srv.category}
                </span>
                <span className="text-xs text-gray-400 font-mono">#{srv.order}</span>
              </div>

              <h3 className="font-bold text-gray-900 text-lg leading-snug">{srv.title}</h3>
              {srv.subtitle && <p className="text-xs font-semibold text-[#D5A34F]">{srv.subtitle}</p>}
              <p className="text-xs text-gray-500 line-clamp-3 leading-relaxed">{srv.description}</p>

              {srv.keyHighlights && srv.keyHighlights.length > 0 && (
                <div className="pt-2">
                  <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block mb-1">
                    Key Highlights
                  </span>
                  <ul className="text-xs text-gray-600 space-y-1">
                    {srv.keyHighlights.slice(0, 2).map((h, i) => (
                      <li key={i} className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#0C9586]" />
                        <span className="truncate">{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="pt-4 mt-4 border-t border-gray-100 flex items-center justify-between">
              <span className="text-[11px] text-gray-400">Icon: {srv.icon}</span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => handleOpenEdit(srv)}
                  className="p-2 text-gray-600 hover:text-[#0C9586] hover:bg-[#0C9586]/10 rounded-xl transition-colors"
                  title="Edit service"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setItemToDelete(srv)}
                  className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors"
                  title="Delete service"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Edit Modal */}
      {isModalOpen && editingService && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-xl max-h-[90vh] bg-white rounded-3xl shadow-2xl border border-gray-100 flex flex-col overflow-hidden">
            <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#0C9586]/10 text-[#0C9586] flex items-center justify-center">
                  <Stethoscope className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-gray-900 text-base">
                  {editingService.title ? `Edit: ${editingService.title}` : 'Add Clinical Service'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="text-gray-400 hover:text-gray-600 p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Service Title</label>
                  <input
                    type="text"
                    value={editingService.title}
                    onChange={(e) => setEditingService({ ...editingService, title: e.target.value })}
                    className="w-full px-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white font-semibold"
                    placeholder="e.g. Cirrhosis & Portal Hypertension"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Category</label>
                  <select
                    value={editingService.category}
                    onChange={(e) => setEditingService({ ...editingService, category: e.target.value as any })}
                    className="w-full px-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white"
                  >
                    <option value="Hepatology">Hepatology</option>
                    <option value="Gastroenterology">Gastroenterology</option>
                    <option value="Endoscopy">Endoscopy</option>
                    <option value="Specialized">Specialized</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Subtitle / Tagline</label>
                <input
                  type="text"
                  value={editingService.subtitle}
                  onChange={(e) => setEditingService({ ...editingService, subtitle: e.target.value })}
                  className="w-full px-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white"
                  placeholder="Advanced medical & interventional management"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Description</label>
                <textarea
                  rows={3}
                  value={editingService.description}
                  onChange={(e) => setEditingService({ ...editingService, description: e.target.value })}
                  className="w-full px-4 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white"
                  placeholder="Full clinical explanation for patients..."
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                  Key Highlights / Focus Points (One per line)
                </label>
                <textarea
                  rows={4}
                  value={highlightsText}
                  onChange={(e) => setHighlightsText(e.target.value)}
                  className="w-full px-4 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white font-mono text-xs leading-relaxed"
                  placeholder="e.g. Non-invasive FibroScan liver stiffness assessment"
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
                onClick={() => handleSaveModal(editingService)}
                className="px-5 py-2 text-sm font-semibold text-white bg-[#0C9586] hover:bg-[#0A8577] rounded-xl shadow-sm transition-all"
              >
                Save Service
              </button>
            </div>
          </div>
        </div>
      )}

      <ConfirmDialog
        isOpen={Boolean(itemToDelete)}
        title="Delete Service?"
        message={`Are you sure you want to remove "${itemToDelete?.title}"?`}
        confirmLabel="Yes, Delete"
        onConfirm={() => {
          if (itemToDelete) {
            setServices((prev) => prev.filter((s) => s.id !== itemToDelete.id));
            setItemToDelete(null);
          }
        }}
        onCancel={() => setItemToDelete(null)}
      />
    </div>
  );
};
