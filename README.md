# NEXTTRP

NEXTTRP is a full-stack travel package marketplace and comparison platform. The repository contains separate Expo apps for users, admins, and vendors, plus a Node.js/Express backend API.

## Apps

- `NexTtrp-user`: customer app for package discovery, search, wishlist, booking, payments, enquiries, reviews, notifications, and chat.
- `NexTtrp-admin-app`: admin app for managing platform data and operations.
- `NexTtrp-vendor-app`: vendor app for travel partners.
- `NexTtrp-backend`: Express API for auth-aware data access, bookings, packages, payments, reviews, enquiries, notifications, invoices, and AI chat.

## Tech Stack

- Expo, React Native, TypeScript, Expo Router
- Zustand and TanStack Query
- Node.js, Express, TypeScript
- Supabase for database and authentication
- Cloudinary for media uploads
- Razorpay for payments
- Resend for email
- Gemini for AI travel chat
- Sentry and Pino for monitoring/logging

## Project Structure

```text
NextTrip/
|-- NexTtrp-admin-app/    # Expo admin app
|-- NexTtrp-backend/      # Node.js + Express API
|-- NexTtrp-user/         # Expo customer app
|-- NexTtrp-vendor-app/   # Expo vendor app
|-- docker-compose.yml
|-- eas.json
|-- package.json
`-- README.md
```

## Prerequisites

- Node.js 22+ for the backend
- Node.js 20+ for the Expo apps
- npm
- Expo Go app for physical mobile testing
- Supabase, Cloudinary, Razorpay, Resend, and Gemini credentials

## Environment Setup

Copy each example file and fill in real values locally:

```bash
copy NexTtrp-backend\.env.example NexTtrp-backend\.env
copy NexTtrp-user\.env.example NexTtrp-user\.env
copy NexTtrp-admin-app\.env.example NexTtrp-admin-app\.env
copy NexTtrp-vendor-app\.env.example NexTtrp-vendor-app\.env
```

For a physical Android/iOS device, set each Expo app API URL to your computer's LAN IP:

```env
EXPO_PUBLIC_API_BASE_URL=http://<YOUR_LAN_IP>:3000/api/v1
```

Do not commit `.env` files. Keep private keys such as `SUPABASE_SERVICE_ROLE_KEY`, `RAZORPAY_KEY_SECRET`, `RESEND_API_KEY`, and `GEMINI_API_KEY` only in local or deployment environment variables.

## Install Dependencies

```bash
cd NexTtrp-backend
npm install

cd ..\NexTtrp-user
npm install

cd ..\NexTtrp-admin-app
npm install

cd ..\NexTtrp-vendor-app
npm install
```

## Run Locally

Start the backend:

```bash
cd NexTtrp-backend
npm run dev
```

Start any Expo app:

```bash
cd NexTtrp-user
npx expo start --clear
```

Use the same command from `NexTtrp-admin-app` or `NexTtrp-vendor-app` to run those apps. If multiple Expo apps are running at the same time, start them on different ports.

## Useful Scripts

Backend:

```bash
npm run dev
npm run build
npm start
npm test
```

Expo apps:

```bash
npm start
npm run android
npm run ios
npm run web
npm run lint
npm run type-check
```

## Push To GitHub

If this folder is already a Git repository, point it to the target GitHub repo and push:

```bash
git remote set-url origin https://github.com/abhishek-0409/NextTrp.git
git add .
git commit -m "Initial project upload"
git branch -M main
git push -u origin main
```

If `origin` does not exist yet, use this instead of `git remote set-url`:

```bash
git remote add origin https://github.com/abhishek-0409/NextTrp.git
```
