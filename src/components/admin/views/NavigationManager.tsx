import React, { useState } from 'react';
import { useCMS } from '../../../context/CMSContext';
import { Plus, Edit2, Trash2, Save, MoveUp, MoveDown, ExternalLink, X } from 'lucide-react';
import { NavItem } from '../../../types';
import { ConfirmDialog } from '../ConfirmDialog';

export const NavigationManager: React.FC = () => {
  const { navigation, setNavigation, saveToServer, isSaving } = useCMS();
  const [editingItem, setEditingItem] = useState<NavItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<NavItem | null>(null);

  const moveItem = (index: number, direction: 'up' | 'down') => {
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= navigation.length) return;

    const copy = [...navigation];
    const temp = copy[index];
    copy[index] = copy[targetIndex];
    copy[targetIndex] = temp;
    setNavigation(copy);
  };

  const handleCreateNew = () => {
    const newItem: NavItem = {
      id: `nav-${Date.now().toString().slice(-4)}`,
      label: '',
      path: '/',
      enabled: true,
    };
    setEditingItem(newItem);
    setIsModalOpen(true);
  };

  const handleSaveModal = (item: NavItem) => {
    setNavigation((prev) => {
      const exists = prev.some((n) => n.id === item.id);
      if (exists) {
        return prev.map((n) => (n.id === item.id ? item : n));
      }
      return [...prev, item];
    });
    setIsModalOpen(false);
    setEditingItem(null);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-gray-100">
        <div>
          <h1 className="text-2xl font-heading font-bold text-gray-900 tracking-tight">Navigation Menu</h1>
          <p className="text-sm text-gray-500 mt-1">
            Reorder, rename, add, or disable links displayed in the desktop header and mobile drawer.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleCreateNew}
            className="px-4 py-2.5 rounded-xl bg-gray-900 hover:bg-black text-white font-semibold text-sm transition-all flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span>Add Menu Item</span>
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

      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden divide-y divide-gray-100">
        {navigation.map((item, index) => (
          <div
            key={item.id}
            className="p-4 flex items-center justify-between gap-4 hover:bg-gray-50/50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="flex flex-col gap-1">
                <button
                  type="button"
                  disabled={index === 0}
                  onClick={() => moveItem(index, 'up')}
                  className="p-1 text-gray-400 hover:text-gray-700 disabled:opacity-20 transition-colors"
                >
                  <MoveUp className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  disabled={index === navigation.length - 1}
                  onClick={() => moveItem(index, 'down')}
                  className="p-1 text-gray-400 hover:text-gray-700 disabled:opacity-20 transition-colors"
                >
                  <MoveDown className="w-3.5 h-3.5" />
                </button>
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-gray-900 text-sm">{item.label}</span>
                  {item.children && item.children.length > 0 && (
                    <span className="text-[10px] font-semibold bg-[#0C9586]/10 text-[#0C9586] px-2 py-0.5 rounded-full">
                      Dropdown ({item.children.length})
                    </span>
                  )}
                  {item.isExternal && (
                    <ExternalLink className="w-3 h-3 text-gray-400" />
                  )}
                </div>
                <div className="text-xs text-gray-400 font-mono mt-0.5">{item.path}</div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <label className="flex items-center gap-2 text-xs font-semibold text-gray-600 cursor-pointer">
                <input
                  type="checkbox"
                  checked={item.enabled !== false}
                  onChange={(e) => {
                    const copy = [...navigation];
                    copy[index].enabled = e.target.checked;
                    setNavigation(copy);
                  }}
                  className="w-4 h-4 text-[#0C9586] rounded"
                />
                <span className="hidden sm:inline">Enabled</span>
              </label>

              <button
                type="button"
                onClick={() => {
                  setEditingItem(item);
                  setIsModalOpen(true);
                }}
                className="p-2 text-gray-400 hover:text-[#0C9586] rounded-xl hover:bg-[#0C9586]/10 transition-colors"
                title="Edit item"
              >
                <Edit2 className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setItemToDelete(item)}
                className="p-2 text-gray-400 hover:text-red-600 rounded-xl hover:bg-red-50 transition-colors"
                title="Delete item"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Edit Modal */}
      {isModalOpen && editingItem && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl border border-gray-100 flex flex-col overflow-hidden">
            <div className="p-5 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
              <h3 className="font-bold text-gray-900 text-base">
                {editingItem.label ? `Edit: ${editingItem.label}` : 'New Menu Link'}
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
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Display Label</label>
                <input
                  type="text"
                  value={editingItem.label}
                  onChange={(e) => setEditingItem({ ...editingItem, label: e.target.value })}
                  className="w-full px-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white font-semibold"
                  placeholder="e.g. Liver Care"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Navigation Path / URL</label>
                <input
                  type="text"
                  value={editingItem.path}
                  onChange={(e) => setEditingItem({ ...editingItem, path: e.target.value })}
                  className="w-full px-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white font-mono"
                  placeholder="/hepatology"
                />
              </div>

              <div className="space-y-2 pt-2">
                <label className="flex items-center gap-2 text-xs font-semibold text-gray-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editingItem.isExternal || false}
                    onChange={(e) => setEditingItem({ ...editingItem, isExternal: e.target.checked })}
                    className="w-4 h-4 text-[#0C9586] rounded"
                  />
                  <span>External Website Link</span>
                </label>

                <label className="flex items-center gap-2 text-xs font-semibold text-gray-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editingItem.openInNewTab || false}
                    onChange={(e) => setEditingItem({ ...editingItem, openInNewTab: e.target.checked })}
                    className="w-4 h-4 text-[#0C9586] rounded"
                  />
                  <span>Open in New Tab</span>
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
                Save Item
              </button>
            </div>
          </div>
        </div>
      )}

      <ConfirmDialog
        isOpen={Boolean(itemToDelete)}
        title="Delete Menu Item?"
        message={`Are you sure you want to remove "${itemToDelete?.label}" from the navigation bar?`}
        confirmLabel="Yes, Delete Link"
        onConfirm={() => {
          if (itemToDelete) {
            setNavigation((prev) => prev.filter((n) => n.id !== itemToDelete.id));
            setItemToDelete(null);
          }
        }}
        onCancel={() => setItemToDelete(null)}
      />
    </div>
  );
};
