# Security Specification: Portfolio Live Updates & Notifications

## 1. Data Invariants
1. Every document in `/announcements/{announcementId}` must have a valid document ID matching `^[a-zA-Z0-9_\-]+$` with length `1..128`.
2. Ordinary visitors (unauthenticated or non-owner signed-in accounts) may ONLY read (`get` / `list`) documents where `resource.data.published == true`. Drafts (`published == false`) are strictly inaccessible to anyone except the verified portfolio owner.
3. Only the verified owner account (`request.auth.token.email == 'michaelmuriuki707@gmail.com' && request.auth.token.email_verified == true`) may `create`, `update`, or `delete` documents.
4. No shadow/ghost fields are permitted: `create` enforces `hasAll` + `hasOnly` for the exact 9 schema keys, and `update` enforces `affectedKeys().hasOnly(...)` excluding immutable fields (`authorUid`, `createdAt`).
5. Temporal integrity: `createdAt` must equal `request.time` on `create` and stay immutable on `update`; `updatedAt` must equal `request.time` on both `create` and `update`.
6. Link safety: `linkUrl` must be empty or use `https://`, `http://`, a same-site relative `/path`, or a `#section` anchor. `javascript:` and `data:` schemes are rejected server-side and client-side.
7. Zero PII is stored inside `/announcements` documents.

## 2. Adversarial Payloads ("Dirty Dozen")
All 12 payloads below must be rejected (`PERMISSION_DENIED`) by `firestore.rules`:

1. **Unauthenticated Create**: Visitor with `auth == null` creates `{ title: "Hack", summary: "x", category: "announcement", linkUrl: "", linkLabel: "", published: true, authorUid: "anon", createdAt: serverTimestamp, updatedAt: serverTimestamp }`.
2. **Non-Owner Create**: Signed-in user `other@example.com` (verified) creates a valid announcement.
3. **Email Spoofing Attack**: Signed-in user with `email: "michaelmuriuki707@gmail.com"` and `email_verified: false` creates or deletes an announcement.
4. **Draft Enumeration (`list`)**: Unauthenticated visitor queries `/announcements` with `where('published', '==', false)` or without a `published == true` filter.
5. **Direct Draft Read (`get`)**: Unauthenticated visitor runs `getDoc(doc(db, 'announcements', 'draft-1'))`.
6. **Shadow / Ghost Field Create**: Verified owner creates announcement with extra field `isPinned: true` or `role: "superadmin"`.
7. **Shadow Field Update**: Verified owner updates announcement with extra field `legacyFlag: true`.
8. **Immutable Field Tampering**: Verified owner updates `authorUid` or `createdAt` to a new value.
9. **Client Timestamp Forgery**: Verified owner creates announcement with `createdAt: "2020-01-01T00:00:00Z"` instead of `request.time`.
10. **Oversized String / Resource Poisoning**: Verified owner creates announcement with `summary` of length 1000 (`> 500`) or ID of length 200 (`> 128`).
11. **Malicious Link Scheme (XSS)**: Verified owner creates announcement with `linkUrl: "javascript:alert(1)"` or `"data:text/html,<h1>x</h1>"`.
12. **Invalid Category / Value Poisoning**: Verified owner updates `category: "promo"` (not in `['project', 'announcement']`) or `published: "true"` (string instead of boolean).

## 3. Rules Verification Plan
- Lint `DRAFT_firestore.rules` -> `firestore.rules` using ESLint with `@firebase/eslint-plugin-security-rules`.
- Verify all 12 adversarial cases conceptually against the deployed boolean expressions and deploy via `DeployRules` RPC.
- Verify live read-only public query (`published == true`) and unauthorized write rejection against the provisioned Firestore database.
