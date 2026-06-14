# PRD: Firebase Login (v2)

**Feature:** Required authentication via Firebase  
**Status:** Implemented  
**Depends on:** Existing v1 core loop (photo/text analysis)

---

## 1. Feature summary

Add **required login** so only authenticated users can access First Impression. Authentication uses **Firebase Authentication** with:

- **Google sign-in**
- **Email / password** (sign up, sign in, password reset)

Guests cannot upload photos, run analysis, or view results until signed in.

---

## 2. Goals

| Goal | Detail |
|------|--------|
| Identity | Know who is using the app (Firebase UID) |
| Security | Protect `/api/analyze` with verified ID tokens |
| Foundation | Enable saved history, profiles, and rate limits per user in future releases |
| UX | Fast sign-in that matches the existing dark purple theme |

### Non-goals (this release)

- Saved analysis history (Firestore) — login only, no persistence yet
- Email verification requirement (optional enhancement)
- Apple / GitHub / phone auth
- User profile page beyond display name + avatar
- Role-based admin access

---

## 3. User stories

**US-A1:** As a visitor, I am redirected to login when I open the app unsigned.  
**US-A2:** As a user, I can sign up with email and password.  
**US-A3:** As a user, I can sign in with Google in one click.  
**US-A4:** As a user, I can reset my password via email.  
**US-A5:** As a signed-in user, I can use the full analyze flow (photo/text).  
**US-A6:** As a signed-in user, I can sign out from the app header.  
**US-A7:** As a user, I see clear errors for wrong password, weak password, or duplicate email.

---

## 4. Authentication flows

### 4.1 Routes

| Route | Access | Purpose |
|-------|--------|---------|
| `/login` | Public | Sign in (Google + email) |
| `/signup` | Public | Create account |
| `/forgot-password` | Public | Send password reset email |
| `/` | **Authenticated only** | Existing analyze experience |

### 4.2 Redirect rules

- Unsigned user on `/` → redirect to `/login`
- Signed-in user on `/login` or `/signup` → redirect to `/`
- After successful login/signup → redirect to `/`

---

## 5. Firebase setup

### 5.1 Firebase Console checklist

1. Create or select project in [Firebase Console](https://console.firebase.google.com/)
2. **Authentication → Sign-in method:** enable **Google** and **Email/Password**
3. **Project settings → General:** register a **Web app**; copy config object
4. **Authentication → Settings → Authorized domains:** add `localhost` and production domain
5. **Project settings → Service accounts:** generate **Admin SDK** private key

### 5.2 Environment variables

**Client (public — `NEXT_PUBLIC_*`):**

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_FIREBASE_API_KEY` | Web API key |
| `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN` | `{project}.firebaseapp.com` |
| `NEXT_PUBLIC_FIREBASE_PROJECT_ID` | Project ID |
| `NEXT_PUBLIC_FIREBASE_APP_ID` | App ID |

**Server (private):**

| Variable | Description |
|----------|-------------|
| `FIREBASE_PROJECT_ID` | Same project ID |
| `FIREBASE_CLIENT_EMAIL` | Service account email |
| `FIREBASE_PRIVATE_KEY` | Service account private key (escaped `\n` in `.env.local`) |

---

## 6. Acceptance criteria

- [ ] Unsigned user visiting `/` is redirected to `/login`
- [ ] User can sign up with email/password and land on `/`
- [ ] User can sign in with Google and land on `/`
- [ ] User can reset password via email link
- [ ] Signed-in user can complete photo and text analysis flows
- [ ] `/api/analyze` rejects requests without valid Firebase token (401)
- [ ] Sign out returns user to `/login` and blocks analyze access
- [ ] Auth pages match app visual theme
- [ ] `npm run build` and `npm run lint` pass

See main [PRD.md](PRD.md) for v1 analyze requirements.
