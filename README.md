# React + Firebase Simple Chat Platform
Hackathon practice 1

## Previews
![Home Preview](previews/home.png)
![Register Preview](previews/register.png)
![Login Preview](previews/login.png)
![Messaging Preview](previews/messaging.png)
![Account Preview](previews/account.png)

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

## Firestore data model
- `users/{uid}` - `firstName`, `lastName`, `email`, `createdAt`. Readable by any signed-in user (needed to show the contacts list); writable only by its owner.
- `chats/{chatId}` - one document per 1:1 conversation, `chatId` is the two user ids sorted and joined with `__`. Fields: `participants` (array of the two uids), `lastMessage`, `lastMessageAt`.
- `chats/{chatId}/messages/{messageId}` - `senderId`, `text`, `createdAt`. Messages are immutable once sent.

## Firestore rules
`firestore.rules` in the project root contains the security rules for the collections above (users directory read access, chat/message access restricted to the two participants). Deploy it with the Firebase CLI:
```
firebase deploy --only firestore:rules
```