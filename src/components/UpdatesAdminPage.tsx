import { useEffect, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import { ArrowLeft, Eye, EyeOff, LogOut, Pencil, Plus, Trash2 } from 'lucide-react';
import {
  Announcement,
  ANNOUNCEMENT_LIMITS,
  AnnouncementCategory,
  AnnouncementDraftInput,
  createAnnouncement,
  deleteAnnouncement,
  subscribeAllAnnouncementsForAdmin,
  toggleAnnouncementPublished,
  updateAnnouncement,
  validateAnnouncementInput,
} from '../lib/announcements';
import { auth, googleProvider, isVerifiedOwner, OWNER_EMAIL, testConnection } from '../lib/firebase';
import { AppRoute } from '../lib/seo';

interface UpdatesAdminPageProps {
  onNavigateRoute: (route: AppRoute) => void;
}

const EMPTY_FORM: AnnouncementDraftInput = {
  title: '',
  summary: '',
  category: 'announcement',
  linkUrl: '',
  linkLabel: '',
  published: true,
};

function formatTimestamp(ms: number): string {
  if (!ms) return 'Just now';
  try {
    return new Intl.DateTimeFormat('en-GB', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(ms));
  } catch {
    return '';
  }
}

export function UpdatesAdminPage({ onNavigateRoute }: UpdatesAdminPageProps) {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);

  const [items, setItems] = useState<Announcement[]>([]);
  const [dataError, setDataError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const [form, setForm] = useState<AnnouncementDraftInput>(EMPTY_FORM);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  const ownerVerified = isVerifiedOwner(user);

  useEffect(() => {
    void testConnection();
    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!authReady || !ownerVerified) {
      setItems([]);
      return;
    }

    const unsubscribe = subscribeAllAnnouncementsForAdmin(
      (nextItems) => {
        setItems(nextItems);
        setDataError(null);
      },
      () => {
        setDataError('Could not sync updates right now. Please try again.');
      },
    );

    return () => unsubscribe();
  }, [authReady, ownerVerified]);

  const handleGoogleSignIn = async () => {
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch {
      setAuthError('Sign in was canceled or could not complete.');
    }
  };

  const handleSignOut = async () => {
    setAuthError(null);
    setStatusMessage(null);
    await signOut(auth);
  };

  const resetForm = () => {
    setForm(EMPTY_FORM);
    setEditingId(null);
  };

  const handleEdit = (item: Announcement) => {
    setEditingId(item.id);
    setForm({
      title: item.title,
      summary: item.summary,
      category: item.category,
      linkUrl: item.linkUrl,
      linkLabel: item.linkLabel,
      published: item.published,
    });
    setStatusMessage(null);
    setDataError(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setDataError(null);
    setStatusMessage(null);

    const validated = validateAnnouncementInput(form);
    if (!validated.ok) {
      setDataError(validated.error);
      return;
    }

    setIsSaving(true);
    try {
      if (editingId) {
        await updateAnnouncement(editingId, validated.data);
        setStatusMessage('Update saved.');
      } else {
        await createAnnouncement(validated.data);
        setStatusMessage(
          validated.data.published
            ? 'Update published live.'
            : 'Draft saved privately.',
        );
      }
      resetForm();
    } catch (err) {
      setDataError(err instanceof Error ? err.message : 'Could not save update.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleToggleVisibility = async (item: Announcement) => {
    setBusyId(item.id);
    setDataError(null);
    setStatusMessage(null);
    try {
      await toggleAnnouncementPublished(item.id, !item.published);
      setStatusMessage(!item.published ? 'Update is now live.' : 'Update hidden as draft.');
    } catch {
      setDataError('Could not update visibility.');
    } finally {
      setBusyId(null);
    }
  };

  const handleDeleteConfirm = async (id: string) => {
    setBusyId(id);
    setDataError(null);
    setStatusMessage(null);
    try {
      await deleteAnnouncement(id);
      setPendingDeleteId(null);
      if (editingId === id) {
        resetForm();
      }
      setStatusMessage('Update deleted.');
    } catch {
      setDataError('Could not delete update.');
    } finally {
      setBusyId(null);
    }
  };

  return (
    <main className="min-h-screen bg-[#000000] px-4 py-10 text-[#FFFFFF] sm:px-6 sm:py-14">
      <div className="mx-auto max-w-3xl">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/12 pb-5">
          <div>
            <button
              type="button"
              onClick={() => onNavigateRoute('portfolio')}
              className="action-link action-subtle -ml-2 mb-2 text-xs text-[#A3A3A3] hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to portfolio</span>
            </button>
            <h1 className="font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Updates Manager
            </h1>
          </div>

          {user && (
            <button
              type="button"
              onClick={() => void handleSignOut()}
              className="action-link action-secondary border-white/15 bg-white/5 text-xs text-white hover:bg-white/10"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Sign out</span>
            </button>
          )}
        </div>

        {!authReady ? (
          <p className="py-12 text-center text-sm text-[#A3A3A3]">Checking access...</p>
        ) : !user ? (
          <section className="mt-10 rounded-[20px] border border-white/12 bg-[#0A0A0C] p-6 sm:p-8">
            <h2 className="font-display text-lg font-semibold text-white">Owner sign in</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#A3A3A3]">
              Sign in with your verified Google account to publish, edit or remove live portfolio updates.
            </p>
            {authError && (
              <p role="alert" className="mt-3 text-xs text-[#F07832]">
                {authError}
              </p>
            )}
            <button
              type="button"
              onClick={() => void handleGoogleSignIn()}
              className="action-link action-primary mt-6 text-xs tracking-[0.06em] uppercase"
            >
              Sign in with Google
            </button>
          </section>
        ) : !ownerVerified ? (
          <section className="mt-10 rounded-[20px] border border-white/12 bg-[#0A0A0C] p-6 sm:p-8">
            <h2 className="font-display text-lg font-semibold text-white">Access denied</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#A3A3A3]">
              Signed in as {user.email || 'unknown account'}. Only the verified owner ({OWNER_EMAIL}) can manage portfolio updates.
            </p>
            <button
              type="button"
              onClick={() => void handleSignOut()}
              className="action-link action-secondary mt-6 border-white/15 bg-white/5 text-xs text-white"
            >
              Sign out
            </button>
          </section>
        ) : (
          <div className="mt-8 space-y-8">
            {/* Compose / Edit Form */}
            <form
              onSubmit={(e) => void handleSubmit(e)}
              className="rounded-[20px] border border-white/12 bg-[#0A0A0C] p-5 sm:p-6 space-y-4"
            >
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-base font-semibold text-white">
                  {editingId ? 'Edit update' : 'New update'}
                </h2>
                {editingId && (
                  <button
                    type="button"
                    onClick={resetForm}
                    className="action-link action-subtle text-xs text-[#A3A3A3] hover:text-white"
                  >
                    Cancel edit
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="upd-category" className="block text-xs font-medium text-[#A3A3A3]">
                    Type
                  </label>
                  <select
                    id="upd-category"
                    value={form.category}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        category: e.target.value as AnnouncementCategory,
                      }))
                    }
                    className="mt-1.5 w-full rounded-[14px] border border-white/15 bg-[#000000] px-3.5 py-2.5 text-sm text-white focus:border-[#B84700] focus:outline-none"
                  >
                    <option value="announcement">Portfolio announcement</option>
                    <option value="project">Project update</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="upd-visibility" className="block text-xs font-medium text-[#A3A3A3]">
                    Visibility
                  </label>
                  <select
                    id="upd-visibility"
                    value={form.published ? 'published' : 'draft'}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        published: e.target.value === 'published',
                      }))
                    }
                    className="mt-1.5 w-full rounded-[14px] border border-white/15 bg-[#000000] px-3.5 py-2.5 text-sm text-white focus:border-[#B84700] focus:outline-none"
                  >
                    <option value="published">Published (live for visitors)</option>
                    <option value="draft">Draft (private)</option>
                  </select>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label htmlFor="upd-title" className="text-xs font-medium text-[#A3A3A3]">
                    Title
                  </label>
                  <span className="font-mono text-[11px] text-[#737373]">
                    {form.title.length}/{ANNOUNCEMENT_LIMITS.titleMax}
                  </span>
                </div>
                <input
                  id="upd-title"
                  type="text"
                  required
                  maxLength={ANNOUNCEMENT_LIMITS.titleMax}
                  value={form.title}
                  onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
                  placeholder="Short headline"
                  className="mt-1.5 w-full rounded-[14px] border border-white/15 bg-[#000000] px-3.5 py-2.5 text-sm text-white placeholder:text-[#666666] focus:border-[#B84700] focus:outline-none"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label htmlFor="upd-summary" className="text-xs font-medium text-[#A3A3A3]">
                    Message
                  </label>
                  <span className="font-mono text-[11px] text-[#737373]">
                    {form.summary.length}/{ANNOUNCEMENT_LIMITS.summaryMax}
                  </span>
                </div>
                <textarea
                  id="upd-summary"
                  required
                  rows={3}
                  maxLength={ANNOUNCEMENT_LIMITS.summaryMax}
                  value={form.summary}
                  onChange={(e) => setForm((prev) => ({ ...prev, summary: e.target.value }))}
                  placeholder="Share what changed or what visitors should know"
                  className="mt-1.5 w-full resize-y rounded-[14px] border border-white/15 bg-[#000000] px-3.5 py-2.5 text-sm text-white placeholder:text-[#666666] focus:border-[#B84700] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="upd-link" className="block text-xs font-medium text-[#A3A3A3]">
                    Optional link URL
                  </label>
                  <input
                    id="upd-link"
                    type="text"
                    maxLength={ANNOUNCEMENT_LIMITS.linkUrlMax}
                    value={form.linkUrl}
                    onChange={(e) => setForm((prev) => ({ ...prev, linkUrl: e.target.value }))}
                    placeholder="#projects or https://..."
                    className="mt-1.5 w-full rounded-[14px] border border-white/15 bg-[#000000] px-3.5 py-2.5 text-sm text-white placeholder:text-[#666666] focus:border-[#B84700] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="upd-link-label" className="block text-xs font-medium text-[#A3A3A3]">
                    Optional link label
                  </label>
                  <input
                    id="upd-link-label"
                    type="text"
                    maxLength={ANNOUNCEMENT_LIMITS.linkLabelMax}
                    value={form.linkLabel}
                    onChange={(e) => setForm((prev) => ({ ...prev, linkLabel: e.target.value }))}
                    placeholder="View project"
                    className="mt-1.5 w-full rounded-[14px] border border-white/15 bg-[#000000] px-3.5 py-2.5 text-sm text-white placeholder:text-[#666666] focus:border-[#B84700] focus:outline-none"
                  />
                </div>
              </div>

              {dataError && (
                <p role="alert" className="text-xs text-[#F07832]">
                  {dataError}
                </p>
              )}
              {statusMessage && (
                <p role="status" className="text-xs text-[#D4D4D4]">
                  {statusMessage}
                </p>
              )}

              <div className="pt-1">
                <button
                  type="submit"
                  disabled={isSaving}
                  className="action-link action-primary text-xs tracking-[0.06em] uppercase"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {isSaving
                      ? 'Saving...'
                      : editingId
                        ? 'Save changes'
                        : form.published
                          ? 'Publish live'
                          : 'Save draft'}
                  </span>
                </button>
              </div>
            </form>

            {/* Existing Items */}
            <section className="space-y-3">
              <h2 className="font-display text-base font-semibold text-white">
                Published and draft updates ({items.length})
              </h2>

              {items.length === 0 ? (
                <p className="rounded-[20px] border border-white/10 bg-[#0A0A0C] p-6 text-sm text-[#A3A3A3]">
                  No updates created yet.
                </p>
              ) : (
                <ul className="space-y-3">
                  {items.map((item) => (
                    <li
                      key={item.id}
                      className="rounded-[20px] border border-white/12 bg-[#0A0A0C] p-5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`text-[11px] font-semibold uppercase tracking-[0.06em] ${
                              item.category === 'project' ? 'text-[#F07832]' : 'text-[#A3A3A3]'
                            }`}
                          >
                            {item.category === 'project' ? 'Project update' : 'Announcement'}
                          </span>
                          <span
                            className={`rounded-[10px] border px-2 py-0.5 text-[11px] font-medium ${
                              item.published
                                ? 'border-[#B84700]/60 text-[#F07832]'
                                : 'border-white/15 text-[#A3A3A3]'
                            }`}
                          >
                            {item.published ? 'Live' : 'Draft'}
                          </span>
                        </div>
                        <span className="font-mono text-[11px] text-[#737373]">
                          {formatTimestamp(item.updatedAtMs || item.createdAtMs)}
                        </span>
                      </div>

                      <h3 className="mt-2 text-base font-semibold text-white">{item.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#A3A3A3]">{item.summary}</p>

                      {item.linkUrl && (
                        <p className="mt-2 font-mono text-xs text-[#737373]">
                          Link: {item.linkLabel || item.linkUrl} ({item.linkUrl})
                        </p>
                      )}

                      <div className="mt-4 flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleEdit(item)}
                          disabled={busyId === item.id}
                          className="action-link action-secondary border-white/15 bg-white/5 text-xs text-white hover:bg-white/10"
                        >
                          <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Edit</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => void handleToggleVisibility(item)}
                          disabled={busyId === item.id}
                          className="action-link action-secondary border-white/15 bg-white/5 text-xs text-white hover:bg-white/10"
                        >
                          {item.published ? (
                            <>
                              <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Hide</span>
                            </>
                          ) : (
                            <>
                              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Publish</span>
                            </>
                          )}
                        </button>

                        {pendingDeleteId === item.id ? (
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => void handleDeleteConfirm(item.id)}
                              disabled={busyId === item.id}
                              className="action-link action-primary text-xs"
                            >
                              Confirm delete
                            </button>
                            <button
                              type="button"
                              onClick={() => setPendingDeleteId(null)}
                              className="action-link action-subtle text-xs text-[#A3A3A3]"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setPendingDeleteId(item.id)}
                            disabled={busyId === item.id}
                            className="action-link action-subtle text-xs text-[#A3A3A3] hover:text-white"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Delete</span>
                          </button>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>
        )}
      </div>
    </main>
  );
}
