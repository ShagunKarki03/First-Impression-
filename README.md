# First Impression

A fun web app that tells you what vibe you give off — your movie character, guessed career, aesthetic, and more.

Upload a photo or describe yourself and get a playful First Impression report powered by OpenAI GPT-4o.

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Get an API key from [OpenAI Platform](https://platform.openai.com/api-keys).

3. Set up Firebase Authentication:
   - Create a project in [Firebase Console](https://console.firebase.google.com/)
   - Enable **Google** and **Email/Password** sign-in methods
   - Register a web app and copy the config values
   - Generate a service account private key (Project settings → Service accounts)

4. Copy the environment file and add your keys:

   ```bash
   cp .env.example .env.local
   ```

   Fill in `OPENAI_API_KEY`, the `NEXT_PUBLIC_FIREBASE_*` client vars, and the `FIREBASE_*` admin vars.

5. Start the dev server:

   ```bash
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000) — you'll be redirected to sign in.

## Tech Stack

- Next.js 16 (App Router)
- TypeScript + Tailwind CSS
- Firebase Authentication (Google + Email/Password)
- OpenAI GPT-4o (vision + text)

## Privacy

Sign-in is handled by Firebase. Photos and descriptions are sent to OpenAI for analysis and are not stored on the server.

See [PRD-login.md](PRD-login.md) for authentication requirements.
