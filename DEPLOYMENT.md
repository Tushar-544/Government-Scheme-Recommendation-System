# Deployment Instructions

This project is a React Single Page Application (SPA) that uses Firebase for authentication and database, and the Gemini API for AI recommendations.

## Prerequisites

1.  **Firebase Project:**
    *   Go to the [Firebase Console](https://console.firebase.google.com/).
    *   Create a new project or use an existing one.
    *   Enable **Authentication** (Google Sign-In provider).
    *   Enable **Firestore Database** and deploy the rules from `firestore.rules`.
    *   Register a Web App and get your Firebase configuration.
    *   Update `firebase-applet-config.json` with your project's configuration.

2.  **Gemini API Key:**
    *   Get an API key from [Google AI Studio](https://aistudio.google.com/).

## Deploying to Vercel (Recommended)

Vercel is the easiest way to deploy a Vite React app.

1.  **Push your code to GitHub, GitLab, or Bitbucket.**
2.  **Log in to [Vercel](https://vercel.com/)** and click **Add New Project**.
3.  **Import your repository.**
4.  **Configure the Project:**
    *   **Framework Preset:** Vite
    *   **Build Command:** `npm run build`
    *   **Output Directory:** `dist`
5.  **Environment Variables:**
    *   Add `GEMINI_API_KEY` and set its value to your Gemini API key.
    *   If you moved your Firebase config to environment variables (recommended for production), add those as well (e.g., `VITE_FIREBASE_API_KEY`). Currently, it reads from `firebase-applet-config.json`.
6.  Click **Deploy**.

## Deploying to Render or Railway

While Render and Railway are great for full-stack Node.js apps, this project is a static React SPA. You can still deploy it there using their static site hosting options.

### Render

1.  **Log in to [Render](https://render.com/)** and click **New** -> **Static Site**.
2.  **Connect your repository.**
3.  **Configure the Site:**
    *   **Build Command:** `npm run build`
    *   **Publish Directory:** `dist`
4.  **Environment Variables:**
    *   Add `GEMINI_API_KEY`.
5.  Click **Create Static Site**.

### Railway

1.  **Log in to [Railway](https://railway.app/)** and click **New Project**.
2.  **Deploy from GitHub repo.**
3.  Railway will automatically detect the Vite project.
4.  Go to the **Variables** tab and add `GEMINI_API_KEY`.
5.  Go to the **Settings** tab, under **Deploy**, ensure the build command is `npm run build`.
6.  Railway will build and deploy your static site.

## Important Notes for Production

*   **Security Rules:** Ensure your Firestore security rules (`firestore.rules`) are deployed and correctly restrict access.
*   **API Keys:** Never commit your `GEMINI_API_KEY` to version control. Always use environment variables.
*   **Authorized Domains:** In the Firebase Console, under Authentication -> Settings -> Authorized domains, add the domain where your app is hosted (e.g., `your-app.vercel.app`). Otherwise, Google Sign-In will fail.
