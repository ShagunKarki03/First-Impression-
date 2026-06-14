# Product Requirements Document: First Impression

**Version:** 1.0  
**Last updated:** June 2026  
**Status:** v1 shipped (web)

---

## 1. Overview

### 1.1 Product summary

**First Impression** is a playful web app that tells users what vibe they give off. Users upload a photo or describe themselves in text, and the app returns a fun "First Impression Report" — including guessed movie character, career, aesthetic, and more.

### 1.2 Problem statement

People are curious about how they come across to others — their energy, style, and the story strangers might invent about them. First Impression turns that curiosity into a lightweight, entertaining experience powered by AI, without requiring accounts or social sharing infrastructure.

### 1.3 Product vision

Become the go-to "vibe check" experience on the web: fast, flattering, shareable, and privacy-respecting.

### 1.4 Target users

| Segment | Need |
|---------|------|
| Gen Z / young adults | Fun self-discovery content for social media |
| Casual browsers | Quick entertainment, no commitment |
| Friends groups | Compare impressions, laugh together |

---

## 2. Goals and success metrics

### 2.1 Business goals (v1)

- Ship a working web MVP that completes the core loop in under 30 seconds
- Keep infrastructure cost manageable using OpenAI API with billing credits
- Establish a foundation for future sharing and mobile expansion

### 2.2 Success metrics

| Metric | Target (v1) |
|--------|----------------|
| Core loop completion rate | > 70% of users who upload/describe reach results |
| Time to first result | < 15 seconds (excluding AI latency) |
| Error rate on `/api/analyze` | < 5% under normal API quota |
| Mobile usability | Fully usable on phone browsers |

---

## 3. User stories

### 3.1 Primary flows

**US-1:** As a user, I want to upload a photo so I can see what vibe I give off.  
**US-2:** As a user, I want to crop and reposition my photo before analysis so the result reflects how I want to present myself.  
**US-3:** As a user, I want to describe myself in text when I don't have a photo.  
**US-4:** As a user, I want to receive multiple fun insight cards so the result feels rich and share-worthy.  
**US-5:** As a user, I want to try again easily after seeing my results.

### 3.2 Edge cases

**US-6:** As a user, I want clear error messages when the AI API fails or rate limits are hit.  
**US-7:** As a user, I want validation feedback if my description is too short or my image is too large.

---

## 4. Functional requirements

### 4.1 Input modes

| Mode | Requirements |
|------|----------------|
| **Photo** | Accept JPEG, PNG, WebP; max 4 MB; drag-and-drop or file picker |
| **Text** | 50–500 characters; placeholder examples; live character count |

Users choose one mode per session via a toggle. Only one input type is sent per analysis.

### 4.2 Photo crop editor

After selecting a photo, users enter an edit step before analysis:

- Fixed **1:1 square** crop frame
- **Zoom** via slider or +/- buttons (1x–3x); pinch-to-zoom on mobile
- **Pan** by dragging the image within the frame
- **Apply crop** exports a JPEG data URI for analysis
- **Edit again** reopens the editor with the original photo
- **Remove** clears the upload and returns to the file picker

### 4.3 Analysis output

The AI returns a structured **First Impression Report**:

**Summary headline** — one punchy line (e.g. "You give off 'I have a podcast' energy")

**8 insight cards** (fixed categories):

| ID | Category | Example output |
|----|----------|----------------|
| `vibe` | Overall Vibe | "Quietly chaotic good energy" |
| `movieCharacter` | Movie Character | Character + film + why |
| `guessedCareer` | Guessed Career | What strangers would assume |
| `aesthetic` | Aesthetic | Style label |
| `mainCharacterEnergy` | Main Character Energy | Score + genre |
| `celebrityLookalike` | Celebrity Lookalike | Playful, non-literal |
| `firstDate` | First Date Prediction | Where people think you'd go |
| `wildcard` | Fun Wildcard | Spirit animal, Hogwarts house, LinkedIn headline, etc. |

Each card includes: **title**, **answer**, **explanation** (1–2 sentences), **emoji icon**.

### 4.4 AI behavior rules

- Tone: witty, warm, flattering — never insulting or mean
- Do not comment on sensitive traits (race, ethnicity, weight, disability, age, gender identity, attractiveness scores)
- Photo input: base impressions on style, expression, setting, and energy — not stereotypes
- Text input: lean into what the user wrote; treat celebrity/wildcard as imaginative
- All 8 insights must feel cohesive as one unified read

### 4.5 App states

```
idle → loading → results
idle → loading → error → idle (with error message)
results → try again → idle
```

---

## 5. Non-functional requirements

### 5.1 Platform

- **Web only** for v1 (responsive; works on desktop and mobile browsers)
- No native mobile app in v1

### 5.2 Performance

- Client-side image validation before upload
- Cropped images exported as JPEG (quality 0.92) to reduce payload size
- API rate limit: 10 requests/hour per IP (in-memory)

### 5.3 Privacy and security

- Photos and descriptions are **not stored** on the server
- Input is sent to OpenAI for analysis only
- API key stored server-side in `OPENAI_API_KEY` (never exposed to client)
- No user accounts in v1

### 5.4 Accessibility

- Semantic HTML for cards and forms
- `aria-label` on zoom controls
- Sufficient color contrast on dark theme

---

## 6. Technical architecture

### 6.1 Stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS 4 |
| AI | OpenAI GPT-4o (`openai`) |
| Validation | Zod |
| Image crop | react-easy-crop |

### 6.2 Key routes and files

```
POST /api/analyze     → OpenAI vision/text analysis, structured JSON response
/                     → Single-page client flow (input → loading → results)
```

| Path | Purpose |
|------|---------|
| `app/page.tsx` | Main user flow |
| `app/api/analyze/route.ts` | API handler |
| `lib/openai.ts` | OpenAI client, schema, error mapping |
| `lib/prompts.ts` | System and user prompts |
| `lib/validation.ts` | Request/response Zod schemas |
| `components/PhotoUpload.tsx` | Upload + crop flow |
| `components/ImageCropEditor.tsx` | Zoom, pan, crop UI |
| `components/ResultsGrid.tsx` | Results display |

### 6.3 API contract

**Request (photo):**
```json
{ "type": "photo", "image": "data:image/jpeg;base64,..." }
```

**Request (text):**
```json
{ "type": "text", "description": "..." }
```

**Response:**
```json
{
  "summary": "string",
  "insights": [
    { "id": "vibe", "title": "...", "answer": "...", "explanation": "...", "icon": "✨" }
  ]
}
```

---

## 7. UI/UX requirements

### 7.1 Visual design

- Dark, moody theme with purple accent
- Display font: Syne; body font: DM Sans
- Subtle radial gradient background
- Insight cards animate in with staggered fade/slide

### 7.2 Key screens

1. **Landing** — hero, tagline, input toggle
2. **Photo upload** — drag-drop zone
3. **Crop editor** — crop frame, zoom slider, apply/cancel
4. **Photo preview** — cropped image, edit again / remove
5. **Text input** — textarea with character count
6. **Loading** — cycling fun messages ("Scanning your aura…")
7. **Results** — summary headline + 8-card grid + try again

### 7.3 Copy tone

Playful, confident, never clinical. Errors should be human-readable (quota exceeded, invalid key, safety block).

---

## 8. Out of scope (v1)

- Saved analysis history (auth shipped in v2 — see [PRD-login.md](PRD-login.md))
- Shareable public result URLs
- Download result as image card
- Native mobile app (iOS / Android)
- Payment / usage tiers
- Image generation (output is text only)
- Multi-language support

---

## 9. Future roadmap (post-v1)

| Priority | Feature |
|----------|---------|
| P1 | Share result as image card (Instagram-ready) |
| P2 | Shareable public result links |
| P2 | Saved analysis history (Firestore) |
| P3 | Native mobile app (Expo) |
| P3 | Custom insight categories / themes |

---

## 10. Dependencies and configuration

### 10.1 Environment variables

| Variable | Required | Description |
|----------|----------|-------------|
| `OPENAI_API_KEY` | Yes | OpenAI Platform API key |

### 10.2 External services

- **OpenAI API** — multimodal analysis via GPT-4o (requires billing credits)
- **Vercel** (recommended) — deployment target

### 10.3 Local development

```bash
npm install
cp .env.example .env.local   # add OPENAI_API_KEY
npm run dev                        # http://localhost:3000
npm run dev:restart                # stop existing server and restart
```

---

## 11. Risks and mitigations

| Risk | Impact | Mitigation |
|------|--------|------------|
| OpenAI quota / billing limits | Analysis fails without credits | Clear error messages; monitor usage at platform.openai.com |
| Large base64 payloads | Slow requests / timeouts | Crop + JPEG compression; 4 MB cap |
| AI safety blocks | No result for some photos | Friendly message; suggest different input |
| Duplicate dev servers | Local dev confusion | `dev-start.mjs` detects existing server |

---

## 12. Acceptance criteria (v1)

- [ ] User can upload a photo, crop it, and receive 8 insight cards
- [ ] User can submit a 50+ char description and receive 8 insight cards
- [ ] Results include a summary headline and staggered card animation
- [ ] Invalid input (empty text, oversized file) shows validation errors
- [ ] API errors (quota, invalid key, safety) show user-friendly messages
- [ ] No photos or descriptions persisted server-side
- [ ] App works on mobile Safari and desktop Chrome
- [ ] `npm run build` and `npm run lint` pass

---

## 13. Appendix

### 13.1 Glossary

- **First Impression Report** — the full AI output: summary + 8 insight cards
- **Insight card** — one category of the analysis (vibe, movie character, etc.)
- **Vibe check** — colloquial term for gauging someone's energy/presentation

### 13.2 References

- [OpenAI Platform](https://platform.openai.com/)
- [OpenAI API docs](https://platform.openai.com/docs)
- Project README: `README.md`
