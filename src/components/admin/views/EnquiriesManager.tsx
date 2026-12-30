import React, { useState } from 'react';
import { useCMS } from '../../../context/CMSContext';
import {
  Calendar,
  Phone,
  Mail,
  Search,
  MessageSquare,
  FileSpreadsheet,
  Trash2,
} from 'lucide-react';
import { AppointmentRequest } from '../../../types';
import { ConfirmDialog } from '../ConfirmDialog';

export const EnquiriesManager: React.FC = () => {
  const { appointments, updateAppointmentStatus, deleteAppointment, showToast } = useCMS();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [itemToDelete, setItemToDelete] = useState<AppointmentRequest | null>(null);

  const statuses: AppointmentRequest['status'][] = [
    'NEW',
    'CONTACTED',
    'CONFIRMED',
    'COMPLETED',
    'CANCELLED',
  ];

  const filtered = appointments.filter((app) => {
    const matchesSearch = (
      app.fullName +
      app.mobile +
      (app.email || '') +
      (app.reason || '')
    )
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || app.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: AppointmentRequest['status']) => {
    switch (status) {
      case 'NEW':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'CONTACTED':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'CONFIRMED':
        return 'bg-[#0C9586]/10 text-[#0C9586] border-[#0C9586]/20';
      case 'COMPLETED':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'CANCELLED':
        return 'bg-gray-100 text-gray-600 border-gray-200';
    }
  };

  const getClinicLabel = (a: AppointmentRequest): string => {
    const direct = (a as any).clinic;
    if (direct && typeof direct === 'string') return direct;
    const match = (a.message || '').match(/Location:\s*([^|]+)/i);
    if (match?.[1]?.trim()) return match[1].trim();
    return '—';
  };

  const exportCSV = () => {
    const headers = ['ID', 'Date', 'Full Name', 'Mobile', 'Email', 'Clinic', 'Preferred Date', 'Time', 'Concern', 'Status'];
    const rows = appointments.map((a) => [
      a.id,
      a.createdAt || '',
      `"${a.fullName}"`,
      `"${a.mobile}"`,
      `"${a.email || ''}"`,
      `"${getClinicLabel(a)}"`,
      `"${a.preferredDate || ''}"`,
      `"${a.preferredTime || ''}"`,
      `"${(a.reason || '').replace(/"/g, '""')}"`,
      a.status,
    ]);
    const csvContent =
      'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `dr-akash-appointments-${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Appointments exported to CSV');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-gray-100">
        <div>
          <h1 className="text-2xl font-heading font-bold text-gray-900 tracking-tight">
            Consultation Enquiries & Bookings
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Real-time patient appointments and consultation requests submitted through the website.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={exportCSV}
            className="px-4 py-2.5 rounded-xl bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 font-semibold text-sm transition-all flex items-center gap-2 shadow-sm"
          >
            <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by patient name, mobile..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0C9586] focus:bg-white"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto">
          <button
            type="button"
            onClick={() => setStatusFilter('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
              statusFilter === 'all'
                ? 'bg-gray-900 text-white'
                : 'bg-gray-100 hover:bg-gray-200 text-gray-600'
            }`}
          >
            All ({appointments.length})
          </button>
          {statuses.map((st) => {
            const count = appointments.filter((a) => a.status === st).length;
            return (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
                  statusFilter === st
                    ? 'bg-[#0C9586] text-white'
                    : 'bg-gray-100 hover:bg-gray-200 text-gray-600'
                }`}
              >
                {st} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Appointments List */}
      <div className="space-y-4">
        {filtered.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 border border-gray-100 text-center">
            <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <h4 className="font-bold text-gray-700">No appointment bookings found</h4>
            <p className="text-xs text-gray-400 mt-1">Bookings submitted via the online form will appear here.</p>
          </div>
        ) : (
          filtered.map((item) => {
            const cleanPhone = item.mobile.replace(/[^0-9]/g, '');
            const whatsappUrl = `https://wa.me/${cleanPhone.startsWith('91') ? cleanPhone : '91' + cleanPhone}?text=Dear%20${encodeURIComponent(
              item.fullName
            )},%20this%20is%20regarding%20your%20consultation%20request%20with%20Dr.%20Akash%20Gandotra%20at%20Livasa%20Hospital.`;

            return (
              <div
                key={item.id}
                className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm hover:border-gray-200 transition-all flex flex-col md:flex-row md:items-center justify-between gap-6"
              >
                <div className="space-y-2 flex-1">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-bold text-gray-900 text-base">{item.fullName}</span>
                    <span
                      className={`inline-flex px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase border ${getStatusColor(
                        item.status
                      )}`}
                    >
                      {item.status}
                    </span>
                    <span className="text-xs text-gray-400">
                      Received {item.createdAt ? new Date(item.createdAt).toLocaleDateString() : 'Recently'}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-gray-600">
                    <a
                      href={`tel:${item.mobile}`}
                      className="flex items-center gap-1 font-semibold text-gray-800 hover:text-[#0C9586]"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#0C9586]" />
                      <span>{item.mobile}</span>
                    </a>
                    {item.email && (
                      <a
                        href={`mailto:${item.email}`}
                        className="flex items-center gap-1 hover:text-[#0C9586]"
                      >
                        <Mail className="w-3.5 h-3.5 text-gray-400" />
                        <span>{item.email}</span>
                      </a>
                    )}
                    {(item.preferredDate || item.preferredTime) && (
                      <div className="flex items-center gap-1 text-gray-700 bg-gray-50 px-2 py-1 rounded-lg border border-gray-100">
                        <Calendar className="w-3.5 h-3.5 text-[#0C9586]" />
                        <span>Pref: {item.preferredDate} {item.preferredTime ? `at ${item.preferredTime}` : ''}</span>
                      </div>
                    )}
                    {(() => {
                      const clinic = getClinicLabel(item);
                      const isMedclic = clinic.toUpperCase().includes('MEDCLIC');
                      return (
                        <span
                          className={`inline-flex items-center px-2.5 py-1 rounded-lg text-[11px] font-bold border ${
                            isMedclic
                              ? 'bg-amber-50 text-amber-800 border-amber-200'
                              : clinic === '—'
                              ? 'bg-gray-50 text-gray-500 border-gray-200'
                              : 'bg-emerald-50 text-[#064E47] border-emerald-200'
                          }`}
                        >
                          {clinic}
                        </span>
                      );
                    })()}
                  </div>

                  {item.reason && (
                    <p className="text-xs text-gray-600 bg-gray-50 p-2.5 rounded-xl border border-gray-100">
                      <span className="font-bold text-gray-700">Reason / Symptoms:</span> {item.reason}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 shrink-0">
                  {/* Status Dropdown */}
                  <select
                    value={item.status}
                    onChange={(e) =>
                      updateAppointmentStatus(item.id, e.target.value as AppointmentRequest['status'])
                    }
                    className="px-3 py-2 text-xs font-bold rounded-xl bg-gray-50 border border-gray-200 text-gray-700 focus:outline-none focus:border-[#0C9586]"
                  >
                    <option value="NEW">Status: New</option>
                    <option value="CONTACTED">Status: Contacted</option>
                    <option value="CONFIRMED">Status: Confirmed</option>
                    <option value="COMPLETED">Status: Completed</option>
                    <option value="CANCELLED">Status: Cancelled</option>
                  </select>

                  {/* WhatsApp contact button */}
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-semibold flex items-center gap-1.5 transition-colors"
                    title="Send WhatsApp message"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </a>

                  {/* Call button */}
                  <a
                    href={`tel:${item.mobile}`}
                    className="px-3 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-semibold flex items-center gap-1.5 transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Call</span>
                  </a>

                  {/* Delete button */}
                  <button
                    type="button"
                    onClick={() => setItemToDelete(item)}
                    className="p-2 text-gray-400 hover:text-red-600 rounded-xl hover:bg-red-50 transition-colors"
                    title="Delete record"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      <ConfirmDialog
        isOpen={Boolean(itemToDelete)}
        title="Delete Patient Record?"
        message={`Are you sure you want to delete the enquiry from ${itemToDelete?.fullName}?`}
        confirmLabel="Yes, Delete"
        onConfirm={() => {
          if (itemToDelete) {
            deleteAppointment(itemToDelete.id);
            setItemToDelete(null);
          }
        }}
        onCancel={() => setItemToDelete(null)}
      />
    </div>
  );
};
