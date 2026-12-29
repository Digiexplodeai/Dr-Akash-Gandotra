import React, { useState, useEffect } from 'react';
import { useCMS } from '../../context/CMSContext';
import {
  LayoutDashboard,
  Calendar,
  FileText,
  Stethoscope,
  Image as ImageIcon,
  Settings,
  LogOut,
  ExternalLink,
  Save,
  Menu,
  X,
  Lock,
  AlertCircle,
  Loader2,
  ShieldCheck,
} from 'lucide-react';

// Preserved Editor Subviews
import { HomepageEditor } from './views/HomepageEditor';
import { HeaderEditor } from './views/HeaderEditor';
import { DoctorProfileEditor } from './views/DoctorProfileEditor';
import { FooterEditor } from './views/FooterEditor';
import { ServicesManager } from './views/ServicesManager';
import { ProceduresManager } from './views/ProceduresManager';
import { BlogsManager } from './views/BlogsManager';
import { TestimonialsManager } from './views/TestimonialsManager';
import { FAQsManager } from './views/FAQsManager';
import { ContactManager } from './views/ContactManager';
import { EnquiriesManager } from './views/EnquiriesManager';
import { SEOSettingsEditor } from './views/SEOSettingsEditor';
import { SiteSettingsEditor } from './views/SiteSettingsEditor';
import { LiverCareEditor } from './views/LiverCareEditor';
import { MediaLibrary } from './MediaLibrary';

interface AdminPortalProps {
  isOpen: boolean;
  onClose: () => void;
}

type PrimaryTab = 'overview' | 'appointments' | 'content' | 'treatments' | 'media' | 'settings';
type ContentSubTab = 'homepage' | 'doctor' | 'blogs' | 'testimonials' | 'faqs' | 'footer';
type TreatmentSubTab = 'liverCare' | 'services' | 'procedures';
type SettingsSubTab = 'branding' | 'contact' | 'seo' | 'system';

const PRIMARY_NAV: {
  id: PrimaryTab;
  label: string;
  icon: React.FC<{ className?: string }>;
}[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'appointments', label: 'Appointments', icon: Calendar },
  { id: 'content', label: 'Website Content', icon: FileText },
  { id: 'treatments', label: 'Treatments', icon: Stethoscope },
  { id: 'media', label: 'Media Library', icon: ImageIcon },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export const AdminPortal: React.FC<AdminPortalProps> = ({ isOpen, onClose }) => {
  const {
    isAdminLoggedIn,
    loginAdmin,
    loginWithGoogle,
    logoutAdmin,
    saveToServer,
    isSaving,
    hasUnsavedChanges,
    appointments,
  } = useCMS();

  const [activeTab, setActiveTab] = useState<PrimaryTab>('overview');
  const [contentSubTab, setContentSubTab] = useState<ContentSubTab>('homepage');
  const [treatmentSubTab, setTreatmentSubTab] = useState<TreatmentSubTab>('liverCare');
  const [settingsSubTab, setSettingsSubTab] = useState<SettingsSubTab>('branding');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);

  // Auth form state
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('admin123');
  const [authError, setAuthError] = useState<string | null>(null);
  const [isSubmittingAuth, setIsSubmittingAuth] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setIsSubmittingAuth(true);
    const res = await loginAdmin(username, password);
    setIsSubmittingAuth(false);
    if (!res.success) {
      setAuthError(res.error || 'Invalid credentials.');
    }
  };

  const safeAppointments = Array.isArray(appointments) ? appointments : [];
  const newCount = safeAppointments.filter((a) => a.status === 'NEW').length;
  const confirmedCount = safeAppointments.filter((a) => a.status === 'CONFIRMED').length;
  const pendingCount = safeAppointments.filter(
    (a) => a.status === 'NEW' || a.status === 'PENDING'
  ).length;

  const todayFormatted = new Date().toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const activeLabel = PRIMARY_NAV.find((n) => n.id === activeTab)?.label || 'Overview';

  return (
    <div className="fixed inset-0 z-[9990] bg-[#062D29]/80 backdrop-blur-sm flex overflow-hidden">
      {!isAdminLoggedIn ? (
        <div className="w-full h-full flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white rounded-2xl p-8 shadow-2xl border border-[#E5E7EB] relative">
            <button
              onClick={onClose}
              className="absolute top-5 right-5 p-2 rounded-lg text-[#667085] hover:text-[#101828] hover:bg-gray-100 transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-12 h-12 rounded-xl bg-[#062D29] text-white flex items-center justify-center mb-5">
              <Lock className="w-5 h-5" />
            </div>

            <h2 className="text-xl font-bold text-[#101828]">Admin Portal</h2>
            <p className="text-xs text-[#667085] mt-1 mb-6">
              Sign in to manage Dr. Akash Gandotra&apos;s website and appointments.
            </p>

            {authError && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{authError}</span>
              </div>
            )}

            <button
              type="button"
              onClick={async () => {
                setAuthError(null);
                setIsSubmittingAuth(true);
                const res = await loginWithGoogle();
                setIsSubmittingAuth(false);
                if (!res.success) setAuthError(res.error || 'Google sign-in failed.');
              }}
              disabled={isSubmittingAuth}
              className="w-full py-2.5 px-4 rounded-lg border border-[#E5E7EB] bg-white hover:bg-gray-50 text-[#101828] font-medium text-xs flex items-center justify-center gap-2 mb-4 disabled:opacity-50"
            >
              <span>Sign in with Google</span>
            </button>

            <form onSubmit={handleLoginSubmit} className="space-y-3.5">
              <div>
                <label className="block text-xs font-medium text-[#101828] mb-1">Username</label>
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm border border-[#E5E7EB] rounded-lg focus:outline-none focus:border-[#087F70]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#101828] mb-1">Password</label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm border border-[#E5E7EB] rounded-lg focus:outline-none focus:border-[#087F70]"
                />
              </div>
              <button
                type="submit"
                disabled={isSubmittingAuth}
                className="w-full py-2.5 rounded-lg bg-[#087F70] hover:bg-[#066B5E] text-white font-semibold text-sm flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isSubmittingAuth ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <ShieldCheck className="w-4 h-4" />
                )}
                <span>{isSubmittingAuth ? 'Verifying...' : 'Sign In'}</span>
              </button>
            </form>
          </div>
        </div>
      ) : (
        <div className="w-full h-full flex bg-[#F7F8FA] overflow-hidden">
          {/* Clean 6-Module Collapsible Sidebar (#092D29) */}
          <aside
            className={`fixed inset-y-0 left-0 z-30 ${
              isCollapsed ? 'md:w-[72px]' : 'md:w-60'
            } w-60 bg-[#092D29] text-white flex flex-col transition-all duration-200 md:static md:translate-x-0 shrink-0 ${
              isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
            }`}
          >
            <div className="h-14 px-4 border-b border-white/10 flex items-center justify-between shrink-0">
              {!isCollapsed && (
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-white truncate">Dr. Akash Gandotra</p>
                  <p className="text-[11px] text-white/55">Admin CMS</p>
                </div>
              )}
              <button
                type="button"
                onClick={() => setIsCollapsed((c) => !c)}
                className="hidden md:flex p-1.5 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-colors"
                title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              >
                <Menu className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setIsSidebarOpen(false)}
                className="md:hidden text-white/70 hover:text-white p-1"
                aria-label="Close sidebar"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-2.5 py-3 space-y-1">
              {PRIMARY_NAV.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    title={isCollapsed ? item.label : undefined}
                    onClick={() => {
                      setActiveTab(item.id);
                      setIsSidebarOpen(false);
                    }}
                    className={`w-full flex items-center ${
                      isCollapsed ? 'justify-center px-2' : 'justify-between px-3'
                    } py-2 rounded-lg text-[13px] font-medium transition-colors ${
                      isActive
                        ? 'bg-[#1A5148] text-white'
                        : 'text-white/75 hover:text-white hover:bg-white/8'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon className="w-4 h-4 shrink-0" />
                      {!isCollapsed && <span>{item.label}</span>}
                    </span>
                    {!isCollapsed && item.id === 'appointments' && newCount > 0 && (
                      <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-white/15 text-white">
                        {newCount}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>

            <div className="p-2.5 border-t border-white/10 space-y-0.5 shrink-0">
              <button
                type="button"
                title={isCollapsed ? 'View Public Website' : undefined}
                onClick={onClose}
                className={`w-full flex items-center ${
                  isCollapsed ? 'justify-center px-2' : 'gap-2.5 px-3'
                } py-2 rounded-lg text-[13px] text-white/75 hover:text-white hover:bg-white/8 transition-colors`}
              >
                <ExternalLink className="w-4 h-4 shrink-0" />
                {!isCollapsed && <span>View Website</span>}
              </button>
              <button
                type="button"
                title={isCollapsed ? 'Logout' : undefined}
                onClick={() => logoutAdmin()}
                className={`w-full flex items-center ${
                  isCollapsed ? 'justify-center px-2' : 'gap-2.5 px-3'
                } py-2 rounded-lg text-[13px] text-white/75 hover:text-red-300 hover:bg-white/8 transition-colors`}
              >
                <LogOut className="w-4 h-4 shrink-0" />
                {!isCollapsed && <span>Logout</span>}
              </button>
            </div>
          </aside>

          {/* Main Workspace */}
          <div className="flex-1 flex flex-col overflow-hidden bg-[#F6F8F7]">
            <header className="h-14 bg-white border-b border-[#E1E7E4] px-5 sm:px-6 flex items-center justify-between gap-4 shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <button
                  type="button"
                  onClick={() => setIsSidebarOpen(true)}
                  className="md:hidden p-1.5 rounded-lg text-[#667085] hover:bg-gray-100"
                  aria-label="Open sidebar"
                >
                  <Menu className="w-5 h-5" />
                </button>
                <div className="flex items-center gap-2 text-xs text-[#667085] truncate">
                  <span className="hidden sm:inline">Admin CMS</span>
                  <span className="hidden sm:inline text-[#98A2B3]">/</span>
                  <h1 className="text-sm font-semibold text-[#101828] truncate">{activeLabel}</h1>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <span className="hidden sm:inline-flex items-center gap-1.5 text-[11.5px] font-medium text-[#667085]">
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      isSaving
                        ? 'bg-emerald-500 animate-pulse'
                        : hasUnsavedChanges
                        ? 'bg-amber-500'
                        : 'bg-emerald-500'
                    }`}
                  />
                  {isSaving
                    ? 'Saving...'
                    : hasUnsavedChanges
                    ? 'Unpublished changes'
                    : 'All changes published'}
                </span>
                <button
                  type="button"
                  onClick={onClose}
                  className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E1E7E4] bg-white hover:bg-gray-50 text-xs font-medium text-[#101828] transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>View Website</span>
                </button>
                <button
                  type="button"
                  disabled={isSaving}
                  onClick={() => saveToServer()}
                  className="px-3.5 py-1.5 rounded-lg bg-[#087F70] hover:bg-[#066B5E] text-xs font-semibold text-white flex items-center gap-1.5 transition-colors disabled:opacity-50"
                >
                  {isSaving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
                  <span>{isSaving ? 'Publishing...' : hasUnsavedChanges ? 'Publish Changes' : 'Published'}</span>
                </button>
              </div>
            </header>

            <main className="flex-1 overflow-y-auto p-5 sm:p-6">
              {activeTab === 'overview' && (
                <div className="max-w-5xl space-y-6">
                  {/* Compact Heading + Date */}
                  <div className="flex flex-wrap items-end justify-between gap-4">
                    <div>
                      <h2 className="text-xl font-semibold text-[#101828]">Overview</h2>
                      <p className="text-xs text-[#667085] mt-0.5">{todayFormatted}</p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => setActiveTab('appointments')}
                        className="px-3 py-1.5 rounded-lg bg-[#087F70] text-white text-xs font-medium hover:bg-[#066B5E]"
                      >
                        View Appointments
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveTab('content')}
                        className="px-3 py-1.5 rounded-lg bg-white border border-[#E5E7EB] text-[#101828] text-xs font-medium hover:bg-gray-50"
                      >
                        Edit Content
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveTab('media')}
                        className="px-3 py-1.5 rounded-lg bg-white border border-[#E5E7EB] text-[#101828] text-xs font-medium hover:bg-gray-50"
                      >
                        Upload Media
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveTab('treatments')}
                        className="px-3 py-1.5 rounded-lg bg-white border border-[#E5E7EB] text-[#101828] text-xs font-medium hover:bg-gray-50"
                      >
                        Manage Treatments
                      </button>
                    </div>
                  </div>

                  {/* Operational Appointment Stats (Real Data Only) */}
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="bg-white rounded-xl p-4 border border-[#E5E7EB]">
                      <p className="text-xs text-[#667085]">New Enquiries</p>
                      <p className="text-2xl font-semibold text-[#101828] mt-1">{newCount}</p>
                    </div>
                    <div className="bg-white rounded-xl p-4 border border-[#E5E7EB]">
                      <p className="text-xs text-[#667085]">Total Requests</p>
                      <p className="text-2xl font-semibold text-[#101828] mt-1">{safeAppointments.length}</p>
                    </div>
                    <div className="bg-white rounded-xl p-4 border border-[#E5E7EB]">
                      <p className="text-xs text-[#667085]">Confirmed</p>
                      <p className="text-2xl font-semibold text-[#101828] mt-1">{confirmedCount}</p>
                    </div>
                    <div className="bg-white rounded-xl p-4 border border-[#E5E7EB]">
                      <p className="text-xs text-[#667085]">Pending</p>
                      <p className="text-2xl font-semibold text-[#101828] mt-1">{pendingCount}</p>
                    </div>
                  </div>

                  {/* Recent Appointments Table */}
                  <div className="bg-white rounded-xl border border-[#E5E7EB] overflow-hidden">
                    <div className="px-5 py-3.5 border-b border-[#E5E7EB] flex items-center justify-between">
                      <h3 className="text-sm font-semibold text-[#101828]">Recent Appointments</h3>
                      <button
                        type="button"
                        onClick={() => setActiveTab('appointments')}
                        className="text-xs font-medium text-[#087F70] hover:underline"
                      >
                        View all
                      </button>
                    </div>
                    {safeAppointments.length === 0 ? (
                      <p className="p-5 text-xs text-[#667085]">No appointment requests yet.</p>
                    ) : (
                      <div className="divide-y divide-[#E5E7EB]">
                        {safeAppointments.slice(0, 6).map((app) => (
                          <div key={app.id} className="px-5 py-3 flex items-center justify-between gap-4">
                            <div className="min-w-0">
                              <p className="text-sm font-medium text-[#101828] truncate">{app.name}</p>
                              <p className="text-xs text-[#667085] truncate">
                                {app.phone} · {app.condition || 'General consultation'}
                              </p>
                            </div>
                            <span className="px-2 py-0.5 rounded text-[11px] font-medium bg-gray-100 text-[#101828] shrink-0">
                              {app.status}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {activeTab === 'appointments' && <EnquiriesManager />}

              {activeTab === 'content' && (
                <div className="space-y-5">
                  <div className="flex flex-wrap gap-1.5 border-b border-[#E5E7EB] pb-3">
                    {([
                      ['homepage', 'Homepage & Hero'],
                      ['doctor', 'Doctor Profile'],
                      ['blogs', 'Blog & Articles'],
                      ['testimonials', 'Patient Reviews'],
                      ['faqs', 'FAQs'],
                      ['footer', 'Footer'],
                    ] as [ContentSubTab, string][]).map(([id, label]) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setContentSubTab(id)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                          contentSubTab === id
                            ? 'bg-[#087F70] text-white'
                            : 'bg-white border border-[#E5E7EB] text-[#667085] hover:text-[#101828]'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                  {contentSubTab === 'homepage' && <HomepageEditor />}
                  {contentSubTab === 'doctor' && <DoctorProfileEditor />}
                  {contentSubTab === 'blogs' && <BlogsManager />}
                  {contentSubTab === 'testimonials' && <TestimonialsManager />}
                  {contentSubTab === 'faqs' && <FAQsManager />}
                  {contentSubTab === 'footer' && <FooterEditor />}
                </div>
              )}

              {activeTab === 'treatments' && (
                <div className="space-y-5">
                  <div className="flex flex-wrap gap-1.5 border-b border-[#E5E7EB] pb-3">
                    {([
                      ['liverCare', 'Liver Care Page'],
                      ['services', 'Clinical Services'],
                      ['procedures', 'Procedures & Endoscopy'],
                    ] as [TreatmentSubTab, string][]).map(([id, label]) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setTreatmentSubTab(id)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                          treatmentSubTab === id
                            ? 'bg-[#087F70] text-white'
                            : 'bg-white border border-[#E5E7EB] text-[#667085] hover:text-[#101828]'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                  {treatmentSubTab === 'liverCare' && <LiverCareEditor />}
                  {treatmentSubTab === 'services' && <ServicesManager />}
                  {treatmentSubTab === 'procedures' && <ProceduresManager />}
                </div>
              )}

              {activeTab === 'media' && <MediaLibrary />}

              {activeTab === 'settings' && (
                <div className="space-y-5">
                  <div className="flex flex-wrap gap-1.5 border-b border-[#E5E7EB] pb-3">
                    {([
                      ['branding', 'Branding & Logo'],
                      ['contact', 'Contact & OPD'],
                      ['seo', 'SEO Defaults'],
                      ['system', 'System & Backup'],
                    ] as [SettingsSubTab, string][]).map(([id, label]) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setSettingsSubTab(id)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                          settingsSubTab === id
                            ? 'bg-[#087F70] text-white'
                            : 'bg-white border border-[#E5E7EB] text-[#667085] hover:text-[#101828]'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                  {settingsSubTab === 'branding' && <HeaderEditor />}
                  {settingsSubTab === 'contact' && <ContactManager />}
                  {settingsSubTab === 'seo' && <SEOSettingsEditor />}
                  {settingsSubTab === 'system' && <SiteSettingsEditor />}
                </div>
              )}
            </main>
          </div>
        </div>
      )}
    </div>
  );
};
