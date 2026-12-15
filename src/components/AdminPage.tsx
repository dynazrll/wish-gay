import { ArrowLeft, LogOut } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { fetchAuthStatus, logoutAdmin } from '../lib/api';
import type { AuthStatus, PortfolioContent } from '../types/portfolio';
import { AdminAuthGate } from './admin/AdminAuthGate';
import { CertificatesManager } from './admin/CertificatesManager';
import { ContactsForm } from './admin/ContactsForm';
import { GalleryManager } from './admin/GalleryManager';
import { ProfileForm } from './admin/ProfileForm';
import { ProjectsManager } from './admin/ProjectsManager';
import { TechStackManager } from './admin/TechStackManager';

interface AdminPageProps {
  content: PortfolioContent;
  onContentUpdated: (content: PortfolioContent) => void;
  onBackToSite: () => void;
}

type AdminTab = 'profile' | 'stack' | 'projects' | 'certificates' | 'gallery' | 'contacts';

const ADMIN_TABS: Array<{ id: AdminTab; label: string }> = [
  { id: 'profile', label: 'Profile' },
  { id: 'stack', label: 'My Skill' },
  { id: 'projects', label: 'Projects' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'gallery', label: 'Photo Montage' },
  { id: 'contacts', label: 'Contact Links' },
];

export function AdminPage({
  content,
  onContentUpdated,
  onBackToSite,
}: AdminPageProps) {
  const [authStatus, setAuthStatus] = useState<AuthStatus | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<AdminTab>('profile');
  const [loggingOut, setLoggingOut] = useState(false);

  const loadAuth = useCallback(async () => {
    setAuthError(null);
    try {
      const status = await fetchAuthStatus();
      setAuthStatus(status);
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Unable to verify session.');
    }
  }, []);

  useEffect(() => {
    loadAuth();
  }, [loadAuth]);

  async function handleLogout() {
    setLoggingOut(true);
    try {
      await logoutAdmin();
      await loadAuth();
    } finally {
      setLoggingOut(false);
    }
  }

  if (authError) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-cream px-6 text-center text-sage-900">
        <span aria-hidden="true" className="text-3xl">
          ✿
        </span>
        <p className="mt-2 text-sm font-semibold text-red-700">{authError}</p>
        <div className="mt-4 flex gap-3">
          <button
            type="button"
            onClick={loadAuth}
            className="cursor-pointer rounded-full bg-sage-600 px-5 py-2 text-sm font-bold text-white shadow-cute transition-all duration-200 hover:-translate-y-0.5 hover:bg-sage-700"
          >
            Retry
          </button>
          <button
            type="button"
            onClick={onBackToSite}
            className="cursor-pointer rounded-full border-2 border-sage-200 bg-white px-5 py-2 text-sm font-bold text-sage-600 transition-colors hover:bg-sage-50 hover:text-sage-800"
          >
            Back to portfolio
          </button>
        </div>
      </div>
    );
  }

  if (!authStatus) {
    return (
      <div className="flex min-h-screen items-center justify-center gap-2 bg-cream text-sm font-semibold text-sage-600">
        <span aria-hidden="true" className="animate-wiggle text-xl">
          ✿
        </span>
        Checking session...
      </div>
    );
  }

  if (!authStatus.authenticated) {
    return (
      <AdminAuthGate
        authStatus={authStatus}
        onAuthenticated={loadAuth}
        onBackToSite={onBackToSite}
      />
    );
  }

  return (
    <div className="min-h-screen bg-cream text-sage-900">
      <header className="sticky top-0 z-30 border-b-2 border-sage-100 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-6">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onBackToSite}
              className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 text-sm font-bold text-sage-600 whitespace-nowrap transition-colors hover:text-sage-800"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              View Site
            </button>
            <span aria-hidden="true" className="text-sage-300">
              /
            </span>
            <h1 className="font-display text-base font-bold text-sage-800 whitespace-nowrap">
              Admin Panel
              <span aria-hidden="true" className="ml-1.5 text-sage-400">
                ✿
              </span>
            </h1>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full border-2 border-sage-200 bg-white px-4 py-2 text-sm font-bold text-sage-700 whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 hover:bg-sage-50 disabled:opacity-60"
          >
            <LogOut className="h-4 w-4" aria-hidden="true" />
            {loggingOut ? 'Logging out...' : 'Log Out'}
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-10">
        <div
          role="tablist"
          aria-label="Admin sections"
          className="flex flex-wrap gap-1.5 rounded-[1.5rem] border-2 border-sage-100 bg-white p-1.5 shadow-cute"
        >
          {ADMIN_TABS.map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-10 cursor-pointer rounded-full px-4 py-2 text-sm font-bold whitespace-nowrap transition-all duration-200 ${
                  isSelected
                    ? 'bg-sage-600 text-white shadow-[0_5px_14px_rgba(102,124,85,0.3)]'
                    : 'text-sage-600 hover:-translate-y-0.5 hover:bg-sage-50 hover:text-sage-800'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="mt-6 rounded-[2rem] border-2 border-sage-100 bg-white p-6 shadow-cute sm:p-8">
          {activeTab === 'profile' && (
            <ProfileForm profile={content.profile} onUpdated={onContentUpdated} />
          )}
          {activeTab === 'stack' && (
            <TechStackManager techStack={content.techStack} onUpdated={onContentUpdated} />
          )}
          {activeTab === 'projects' && (
            <ProjectsManager projects={content.projects} onUpdated={onContentUpdated} />
          )}
          {activeTab === 'certificates' && (
            <CertificatesManager
              certificates={content.certificates}
              onUpdated={onContentUpdated}
            />
          )}
          {activeTab === 'gallery' && (
            <GalleryManager gallery={content.gallery} onUpdated={onContentUpdated} />
          )}
          {activeTab === 'contacts' && (
            <ContactsForm contacts={content.contacts} onUpdated={onContentUpdated} />
          )}
        </div>
      </main>
    </div>
  );
}
