# React + Firebase Simple Chat Platform

## Setup:
1. CREATE an .env file that contains:
    ```env
    VITE_FIREBASE_API_KEY=<your-firebase-api-key>
    VITE_FIREBASE_AUTH_DOMAIN=<your-firebase-auth-domain>
    VITE_FIREBASE_PROJECT_ID=<your-firebase-project-id>
    VITE_FIREBASE_STORAGE_BUCKET=<your-firebase-storage-bucket>
    VITE_FIREBASE_MESSAGING_SENDER_ID=<your-firebase-messaging-sender-id>
    VITE_FIREBASE_APP_ID=<your-firebase-app-id>
    VITE_FIREBASE_MEASUREMENT_ID=<your-firebase-measurement-id>
    ```
    *NOTE: Replace with your actual database credentials.*
2. `npm install`
3. `npm run dev`

## Dependencies
- `firebase`
- `tailwindcss`
- `@tailwindcss/vite`
- `react-router-dom`