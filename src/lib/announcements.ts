import {
  collection,
  deleteDoc,
  doc,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import { auth, db, handleFirestoreError, isVerifiedOwner, OperationType } from './firebase';

export const ANNOUNCEMENTS_COLLECTION = 'announcements';

export const ANNOUNCEMENT_LIMITS = {
  titleMin: 1,
  titleMax: 120,
  summaryMin: 1,
  summaryMax: 500,
  linkUrlMax: 300,
  linkLabelMax: 60,
  publicQueryLimit: 25,
  adminQueryLimit: 50,
} as const;

export const SAFE_LINK_PATTERN = /^(|https?:\/\/[^\s]+|\/[a-zA-Z0-9_\-#/?=&.%]*|#[a-zA-Z0-9_\-]+)$/;
export const VALID_DOC_ID_PATTERN = /^[a-zA-Z0-9_\-]+$/;

export type AnnouncementCategory = 'project' | 'announcement';

export interface Announcement {
  id: string;
  title: string;
  summary: string;
  category: AnnouncementCategory;
  linkUrl: string;
  linkLabel: string;
  published: boolean;
  authorUid: string;
  createdAtMs: number;
  updatedAtMs: number;
}

export interface AnnouncementDraftInput {
  title: string;
  summary: string;
  category: AnnouncementCategory;
  linkUrl: string;
  linkLabel: string;
  published: boolean;
}

export interface ValidatedAnnouncementInput {
  title: string;
  summary: string;
  category: AnnouncementCategory;
  linkUrl: string;
  linkLabel: string;
  published: boolean;
}

export function isSafeAnnouncementUrl(url: string): boolean {
  const trimmed = url.trim();
  if (trimmed.length > ANNOUNCEMENT_LIMITS.linkUrlMax) return false;
  return SAFE_LINK_PATTERN.test(trimmed);
}

export function validateAnnouncementInput(
  raw: AnnouncementDraftInput,
): { ok: true; data: ValidatedAnnouncementInput } | { ok: false; error: string } {
  const title = raw.title.trim();
  const summary = raw.summary.trim();
  const linkUrl = raw.linkUrl.trim();
  const linkLabel = raw.linkLabel.trim();

  if (title.length < ANNOUNCEMENT_LIMITS.titleMin) {
    return { ok: false, error: 'Title is required.' };
  }
  if (title.length > ANNOUNCEMENT_LIMITS.titleMax) {
    return { ok: false, error: `Title must be ${ANNOUNCEMENT_LIMITS.titleMax} characters or fewer.` };
  }
  if (summary.length < ANNOUNCEMENT_LIMITS.summaryMin) {
    return { ok: false, error: 'Summary is required.' };
  }
  if (summary.length > ANNOUNCEMENT_LIMITS.summaryMax) {
    return { ok: false, error: `Summary must be ${ANNOUNCEMENT_LIMITS.summaryMax} characters or fewer.` };
  }
  if (raw.category !== 'project' && raw.category !== 'announcement') {
    return { ok: false, error: 'Please select a valid update type.' };
  }
  if (!isSafeAnnouncementUrl(linkUrl)) {
    return {
      ok: false,
      error: 'Link must be empty, an http(s) URL, a site path like /portfolio or a section anchor like #projects.',
    };
  }
  if (linkLabel.length > ANNOUNCEMENT_LIMITS.linkLabelMax) {
    return {
      ok: false,
      error: `Link label must be ${ANNOUNCEMENT_LIMITS.linkLabelMax} characters or fewer.`,
    };
  }

  return {
    ok: true,
    data: {
      title,
      summary,
      category: raw.category,
      linkUrl,
      linkLabel,
      published: Boolean(raw.published),
    },
  };
}

function toEpochMs(value: unknown): number {
  if (value instanceof Timestamp) {
    return value.toMillis();
  }
  if (value && typeof value === 'object' && 'toMillis' in value && typeof value.toMillis === 'function') {
    const ms = value.toMillis();
    return typeof ms === 'number' ? ms : 0;
  }
  return 0;
}

function mapSnapshotDocs(docs: Array<{ id: string; data: () => Record<string, unknown> }>): Announcement[] {
  const byId = new Map<string, Announcement>();

  for (const snap of docs) {
    if (!VALID_DOC_ID_PATTERN.test(snap.id) || byId.has(snap.id)) continue;
    const d = snap.data();

    const title = typeof d.title === 'string' ? d.title : '';
    const summary = typeof d.summary === 'string' ? d.summary : '';
    const category: AnnouncementCategory = d.category === 'project' ? 'project' : 'announcement';
    const rawLink = typeof d.linkUrl === 'string' ? d.linkUrl : '';
    const linkUrl = isSafeAnnouncementUrl(rawLink) ? rawLink : '';
    const linkLabel = typeof d.linkLabel === 'string' ? d.linkLabel : '';
    const published = d.published === true;
    const authorUid = typeof d.authorUid === 'string' ? d.authorUid : '';
    const createdAtMs = toEpochMs(d.createdAt);
    const updatedAtMs = toEpochMs(d.updatedAt) || createdAtMs;

    if (!title || !summary) continue;

    byId.set(snap.id, {
      id: snap.id,
      title,
      summary,
      category,
      linkUrl,
      linkLabel,
      published,
      authorUid,
      createdAtMs,
      updatedAtMs,
    });
  }

  return Array.from(byId.values()).sort(
    (a, b) => (b.createdAtMs || b.updatedAtMs) - (a.createdAtMs || a.updatedAtMs),
  );
}

function createAnnouncementId(): string {
  const timePart = Date.now().toString(36);
  const randBytes = new Uint8Array(6);
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    crypto.getRandomValues(randBytes);
  } else {
    for (let i = 0; i < randBytes.length; i += 1) {
      randBytes[i] = Math.floor(Math.random() * 256);
    }
  }
  const randPart = Array.from(randBytes, (b) => b.toString(16).padStart(2, '0')).join('');
  return `upd_${timePart}_${randPart}`;
}

export function subscribePublishedAnnouncements(
  onUpdate: (items: Announcement[]) => void,
  onError?: (err: unknown) => void,
): () => void {
  const q = query(
    collection(db, ANNOUNCEMENTS_COLLECTION),
    where('published', '==', true),
    limit(ANNOUNCEMENT_LIMITS.publicQueryLimit),
  );

  return onSnapshot(
    q,
    (snapshot) => {
      onUpdate(mapSnapshotDocs(snapshot.docs));
    },
    (error) => {
      if (onError) {
        onError(error);
      } else {
        console.error('Announcements listener error:', error);
      }
    },
  );
}

export function subscribeAllAnnouncementsForAdmin(
  onUpdate: (items: Announcement[]) => void,
  onError: (err: unknown) => void,
): () => void {
  if (!isVerifiedOwner(auth.currentUser)) {
    onError(new Error('Unauthorized account.'));
    return () => {};
  }

  const q = query(
    collection(db, ANNOUNCEMENTS_COLLECTION),
    limit(ANNOUNCEMENT_LIMITS.adminQueryLimit),
  );

  return onSnapshot(
    q,
    (snapshot) => {
      onUpdate(mapSnapshotDocs(snapshot.docs));
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, ANNOUNCEMENTS_COLLECTION);
      } catch (wrapped) {
        onError(wrapped);
      }
    },
  );
}

export async function createAnnouncement(input: AnnouncementDraftInput): Promise<string> {
  const user = auth.currentUser;
  if (!user || !isVerifiedOwner(user)) {
    throw new Error('Only the verified portfolio owner can publish updates.');
  }

  const validated = validateAnnouncementInput(input);
  if (!validated.ok) {
    throw new Error(validated.error);
  }

  const docId = createAnnouncementId();
  const docPath = `${ANNOUNCEMENTS_COLLECTION}/${docId}`;

  try {
    await setDoc(doc(db, ANNOUNCEMENTS_COLLECTION, docId), {
      title: validated.data.title,
      summary: validated.data.summary,
      category: validated.data.category,
      linkUrl: validated.data.linkUrl,
      linkLabel: validated.data.linkLabel,
      published: validated.data.published,
      authorUid: user.uid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return docId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, docPath);
  }
}

export async function updateAnnouncement(
  id: string,
  input: AnnouncementDraftInput,
): Promise<void> {
  const user = auth.currentUser;
  if (!user || !isVerifiedOwner(user)) {
    throw new Error('Only the verified portfolio owner can edit updates.');
  }
  if (!VALID_DOC_ID_PATTERN.test(id)) {
    throw new Error('Invalid announcement ID.');
  }

  const validated = validateAnnouncementInput(input);
  if (!validated.ok) {
    throw new Error(validated.error);
  }

  const docPath = `${ANNOUNCEMENTS_COLLECTION}/${id}`;

  try {
    await updateDoc(doc(db, ANNOUNCEMENTS_COLLECTION, id), {
      title: validated.data.title,
      summary: validated.data.summary,
      category: validated.data.category,
      linkUrl: validated.data.linkUrl,
      linkLabel: validated.data.linkLabel,
      published: validated.data.published,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, docPath);
  }
}

export async function toggleAnnouncementPublished(
  id: string,
  published: boolean,
): Promise<void> {
  const user = auth.currentUser;
  if (!user || !isVerifiedOwner(user)) {
    throw new Error('Only the verified portfolio owner can change visibility.');
  }
  if (!VALID_DOC_ID_PATTERN.test(id)) {
    throw new Error('Invalid announcement ID.');
  }

  const docPath = `${ANNOUNCEMENTS_COLLECTION}/${id}`;

  try {
    await updateDoc(doc(db, ANNOUNCEMENTS_COLLECTION, id), {
      published: Boolean(published),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, docPath);
  }
}

export async function deleteAnnouncement(id: string): Promise<void> {
  const user = auth.currentUser;
  if (!user || !isVerifiedOwner(user)) {
    throw new Error('Only the verified portfolio owner can delete updates.');
  }
  if (!VALID_DOC_ID_PATTERN.test(id)) {
    throw new Error('Invalid announcement ID.');
  }

  const docPath = `${ANNOUNCEMENTS_COLLECTION}/${id}`;

  try {
    await deleteDoc(doc(db, ANNOUNCEMENTS_COLLECTION, id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, docPath);
  }
}
