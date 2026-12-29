import React, { useState } from 'react';
import { useCMS } from '../../../context/CMSContext';
import { Plus, Edit2, Trash2, Save, Activity, X } from 'lucide-react';
import { ProcedureItem } from '../../../types';
import { ConfirmDialog } from '../ConfirmDialog';

export const ProceduresManager: React.FC = () => {
  const { procedures, setProcedures, saveToServer, isSaving } = useCMS();
  const [editingProc, setEditingProc] = useState<ProcedureItem | null>(null);
  const [prepText, setPrepText] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<ProcedureItem | null>(null);

  const handleCreateNew = () => {
    const newProc: ProcedureItem = {
      id: `proc-${Date.now().toString().slice(-4)}`,
      title: '',
      shortDesc: '',
      fullDesc: '',
      category: 'Diagnostic',
      preparation: ['Overnight fasting of 6-8 hours required.', 'Stop blood-thinning medicines as advised.'],
      procedureSteps: ['Throat local spray or mild conscious sedation', 'Gentle endoscope introduction', 'Detailed mucosal visualization and biopsy if indicated'],
      durationMinutes: '15-20 mins',
      anesthesiaType: 'Conscious Sedation / Local Pharyngeal Spray',
      order: procedures.length + 1,
    };
    setEditingProc(newProc);
    setPrepText(newProc.preparation.join('\n'));
    setIsModalOpen(true);
  };

  const handleOpenEdit = (proc: ProcedureItem) => {
    setEditingProc(proc);
    setPrepText(proc.preparation.join('\n'));
    setIsModalOpen(true);
  };

  const handleSaveModal = (item: ProcedureItem) => {
    const updated: ProcedureItem = {
      ...item,
      preparation: prepText.split('\n').map((s) => s.trim()).filter(Boolean),
    };

    setProcedures((prev) => {
      const exists = prev.some((p) => p.id === updated.id);
      if (exists) {
        return prev.map((p) => (p.id === updated.id ? updated : p));
      }
      return [...prev, updated];
    });
    setIsModalOpen(false);
    setEditingProc(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-gray-100">
        <div>
          <h1 className="text-2xl font-heading font-bold text-gray-900 tracking-tight">
            Procedures & Endoscopy Suites
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Manage Upper GI Endoscopy, Colonoscopy, ERCP, EUS, FibroScan, and clinical preparation guides.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleCreateNew}
            className="px-4 py-2.5 rounded-xl bg-gray-900 hover:bg-black text-white font-semibold text-sm transition-all flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span>Add Procedure</span>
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
        {procedures.map((proc) => (
          <div
            key={proc.id}
            className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#0C9586]/10 text-[#0C9586]">
                  {proc.category}
                </span>
                <span className="text-xs text-gray-400 font-medium">{proc.durationMinutes}</span>
              </div>

              <h3 className="font-bold text-gray-900 text-lg leading-snug">{proc.title}</h3>
              <p className="text-xs text-gray-500 line-clamp-3 leading-relaxed">{proc.shortDesc}</p>

              {proc.preparation && proc.preparation.length > 0 && (
                <div className="pt-2">
                  <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block mb-1">
                    Preparation Guide ({proc.preparation.length} points)
                  </span>
                  <p className="text-xs text-gray-600 line-clamp-2">
                    {proc.preparation[0]}
                  </p>
                </div>
              )}
            </div>

            <div className="pt-4 mt-4 border-t border-gray-100 flex items-center justify-between">
              <span className="text-[11px] text-gray-400 font-mono">Sedation: {proc.anesthesiaType.split('/')[0]}</span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => handleOpenEdit(proc)}
                  className="p-2 text-gray-600 hover:text-[#0C9586] hover:bg-[#0C9586]/10 rounded-xl transition-colors"
                  title="Edit procedure"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setItemToDelete(proc)}
                  className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors"
                  title="Delete procedure"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Edit Modal */}
      {isModalOpen && editingProc && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-2xl max-h-[90vh] bg-white rounded-3xl shadow-2xl border border-gray-100 flex flex-col overflow-hidden">
            <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#0C9586]/10 text-[#0C9586] flex items-center justify-center">
                  <Activity className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-gray-900 text-base">
                  {editingProc.title ? `Edit: ${editingProc.title}` : 'Add New Endoscopy Procedure'}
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
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Procedure Name</label>
                  <input
                    type="text"
                    value={editingProc.title}
                    onChange={(e) => setEditingProc({ ...editingProc, title: e.target.value })}
                    className="w-full px-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white font-semibold"
                    placeholder="e.g. Upper GI Endoscopy (Gastroscopy)"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Category</label>
                  <select
                    value={editingProc.category}
                    onChange={(e) => setEditingProc({ ...editingProc, category: e.target.value as any })}
                    className="w-full px-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white"
                  >
                    <option value="Diagnostic">Diagnostic</option>
                    <option value="Therapeutic">Therapeutic</option>
                    <option value="Advanced">Advanced</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Duration</label>
                  <input
                    type="text"
                    value={editingProc.durationMinutes}
                    onChange={(e) => setEditingProc({ ...editingProc, durationMinutes: e.target.value })}
                    className="w-full px-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white"
                    placeholder="15 - 20 minutes"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Anesthesia / Sedation</label>
                  <input
                    type="text"
                    value={editingProc.anesthesiaType}
                    onChange={(e) => setEditingProc({ ...editingProc, anesthesiaType: e.target.value })}
                    className="w-full px-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white"
                    placeholder="Conscious Sedation / Local Pharyngeal Spray"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Brief Description</label>
                <textarea
                  rows={2}
                  value={editingProc.shortDesc}
                  onChange={(e) => setEditingProc({ ...editingProc, shortDesc: e.target.value })}
                  className="w-full px-4 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white"
                  placeholder="Summary for patient guidance..."
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Detailed Clinical Narrative</label>
                <textarea
                  rows={3}
                  value={editingProc.fullDesc}
                  onChange={(e) => setEditingProc({ ...editingProc, fullDesc: e.target.value })}
                  className="w-full px-4 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white"
                  placeholder="Full clinical explanation..."
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                  Preparation Instructions (One rule per line)
                </label>
                <textarea
                  rows={4}
                  value={prepText}
                  onChange={(e) => setPrepText(e.target.value)}
                  className="w-full px-4 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white font-mono text-xs leading-relaxed"
                  placeholder="e.g. Fast for 6-8 hours prior to procedure"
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
                onClick={() => handleSaveModal(editingProc)}
                className="px-5 py-2 text-sm font-semibold text-white bg-[#0C9586] hover:bg-[#0A8577] rounded-xl shadow-sm transition-all"
              >
                Save Procedure
              </button>
            </div>
          </div>
        </div>
      )}

      <ConfirmDialog
        isOpen={Boolean(itemToDelete)}
        title="Delete Procedure?"
        message={`Are you sure you want to permanently remove "${itemToDelete?.title}"?`}
        confirmLabel="Yes, Delete"
        onConfirm={() => {
          if (itemToDelete) {
            setProcedures((prev) => prev.filter((p) => p.id !== itemToDelete.id));
            setItemToDelete(null);
          }
        }}
        onCancel={() => setItemToDelete(null)}
      />
    </div>
  );
};
