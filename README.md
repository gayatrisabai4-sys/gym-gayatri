# MUSCLE FIT - Modern Gym Web Application

A premium, full-stack gym management application built with React, Firebase, and Express.

## 🚀 Features

- **Modern UI/UX**: Dark + Neon theme with bold typography and smooth animations.
- **User Authentication**: Secure login and registration via Firebase Auth (Google & Email).
- **User Dashboard**: Manage profiles, view membership status, and book training sessions.
- **Admin Panel**: Secure dashboard for managing services, membership plans, quotes, and user messages.
- **Real-time Updates**: Live data synchronization using Firestore.
- **Responsive Design**: Fully optimized for mobile, tablet, and desktop.

## 🛠️ Tech Stack

- **Frontend**: React 19, Vite, Tailwind CSS 4, Lucide Icons, Motion.
- **Backend**: Node.js, Express (API & Static Serving).
- **Database & Auth**: Firebase (Firestore, Authentication).
- **Notifications**: Sonner (Toast notifications).

## 📦 Setup Instructions

### 1. Prerequisites
- Node.js (v18+)
- npm or yarn

### 2. Installation
```bash
# Install dependencies
npm install
```

### 3. Environment Variables
Create a `.env` file in the root directory and add your Firebase configuration:
```env
GEMINI_API_KEY=your_gemini_api_key
APP_URL=your_app_url
```
Note: Firebase configuration is automatically loaded from `firebase-applet-config.json` in this environment.

### 4. Development
```bash
# Start the full-stack development server
npm run dev
```

### 5. Production
```bash
# Build the frontend
npm run build

# Start the production server
npm start
```

## 🔐 Admin Access
The first user with the email `gayatrisabai4@gmail.com` is automatically granted admin privileges.

## 📁 Project Structure
- `/src`: React frontend source code.
- `/src/pages`: Individual page components.
- `/src/components`: Reusable UI components.
- `/src/firebase.ts`: Firebase initialization and configuration.
- `/server.ts`: Express server entry point.
- `/firestore.rules`: Security rules for the database.
- `/firebase-blueprint.json`: Data structure definition.

## 🎨 Design Details
- **Theme**: Dark Background (#050505) with Neon Orange/Red (#FF6321) accents.
- **Typography**: Inter (Body) and Outfit (Display).
- **Animations**: Motion for smooth transitions and hover effects.
