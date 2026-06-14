# CVPilot

CVPilot is an AI-powered resume intelligence platform for ATS scoring, recruiter simulation, resume feedback, keyword matching, interview prediction, glow-up rewrites, shareable career cards, and analysis history.

## Stack

- React + TypeScript + Vite
- Express API for PDF validation, extraction, ATS scoring, and Gemini enhancement
- Firebase Authentication with Google sign-in
- Firestore analysis history with local demo fallback
- Google GenAI SDK (`@google/genai`) for Gemini integration

## Local Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env` and fill in Firebase config. Add `GEMINI_API_KEY` to enable Gemini-enhanced feedback.

3. Run the full app:

   ```bash
   npm run dev
   ```

4. Open `http://localhost:5173`.

The app works in demo mode without Firebase keys so the product can be reviewed immediately. Configure Firebase to enable real Google auth and Firestore-backed persistent history.

## Firebase Notes

- Enable Google provider in Firebase Authentication.
- Add your local and production domains to authorized domains.
- Create Firestore database and secure user analysis docs under `users/{uid}/analyses/{analysisId}`.
- For backend token verification, configure Firebase Admin credentials with `FIREBASE_SERVICE_ACCOUNT_BASE64` and set `REQUIRE_AUTH_FOR_ANALYSIS=true`.

Example Firestore rule shape:

```js
match /users/{userId}/analyses/{analysisId} {
  allow read, write: if request.auth != null && request.auth.uid == userId;
}
```
