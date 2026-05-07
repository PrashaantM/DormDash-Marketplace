This repository is a personal archival version of a COSC 305 (UBC) team project originally hosted under a university GitHub organization (L03_DormDashers), recreated to preserve full commit history and enable portfolio access after the original repo was made private.

## Final Status Report – DormDashers (L03)

**Team:** DormDashers  
**Members:** Saksham Joshi, Prashaant Mudgala, Khushi Lakshmi Kishan  
**Date:** 5 december 2025

### Overall Project Status

- **Implementation:** Core features prototyped and working
- **Stability:** App runs end-to-end on our machines following the setup steps
- **Scope:** ~90% of planned functionality implemented; some advanced/optional features left as future work

### Implemented Features

**Frontend**

- Landing layout with tabs for **Login** and **Sign Up**.
- Auth UI connected to backend via `axios`:
  - Sign up form (username, UBC email, password).
  - Verification token input field under the signup form.
  - Login form for existing users.
- Basic navigation between **Dashboard / My Listings / Messaging / Notifications / Reviews / Settings** (depending on how App is wired).
- **My Listings** tab:
  - Fetches listings from `/api/listings`.
  - Renders grid of cards with image, title, price, status (Active/Sold), views.
  - Dialog to **add** a new listing or **edit** an existing one (state-only for now).
  - Delete removes a listing from the local state.
- **Messaging** tab:
  - UI for conversations/messages (front-end only).
  - Connected to `/api/messaging` endpoint shape (can be extended later).

**Backend**

- Node + Express backend (TypeScript) running on **port 4000**:
  - `src/backend/server.ts` bootstraps routes.
- **Auth route (`/api/auth`)**:
  - `POST /register` – creates a new user, hashes password with bcrypt, generates a **verificationToken**, and stores user in `src/backend/data/users_data.json`.
  - `POST /verify` – checks `{ username, token }`, sets `isVerified = true` when token matches.
  - `POST /login` – checks username + password, requires `isVerified = true`, creates and stores a `sessionToken`.
  - `POST /logout` – clears `sessionToken`.
  - `GET /me` – returns current user based on `sessionToken`.
- **Listings route (`/api/listings`)**:
  - Currently returns **dummy listings** in JSON (for demo & UI integration).
- **Messaging route (`/api/messaging`)**:
  - Route is wired and ready; UI is integrated, backend logic can be extended.

### What Is Not Fully Implemented / Known Limitations

- Listings and messages are not persisted in a real database for now
  - Listings use dummy data and front-end state; changes are not stored across restarts.
- `users_data.json` is a simple file-based store, not a production database.
- Some advanced project management features (notifications, reviews, rich filtering, etc.) are only partially implemented or UI-only.
- No production deployment – project is designed to run locally.

### Code & Documentation Status

- **All code is on the `main` branch** (frontend + backend).
- `backend` lives under `my-app/src/backend`, and the front-end app under `my-app/src`.
- `README.md` includes a **“How to Run the Project”** section with step-by-step instructions.
- Audit-related and stakeholder documents are included in the repository as requested (where applicable).

### Handover Notes

- The project can be run locally by following the README instructions.
- Future developers can:
  - Replace file-based `users_data.json` with a real DB (e.g., Prisma + SQLite/PostgreSQL).
  - Hook listings/messaging routes to the DB instead of dummy data.
  - Extend the messaging backend to support real conversations and persistence.

# How to Run the DormDashers Application

DormDashers is a full-stack prototype application built with **React (Vite)** on the frontend and **Node.js + Express + TypeScript** on the backend.  
This guide explains exactly how to set up and run the project locally.

---

## 1. Prerequisites

You must have the following installed:

### **Node.js (v18+ recommended)**
Check:
```bash
node -v
npm -v


Git

Check:

git --version


If any of these are missing, install from their official websites.

2. Clone the Repository
git clone https://github.ubc.ca/COSC-O-305-101-O2025W1/L03_DormDashers.git
cd L03_DormDashers/my-app


All commands below assume you are inside my-app.

3. Install Dependencies

From inside my-app:

npm install


This installs both frontend and backend libraries such as React, Express, Axios, bcrypt, ts-node, etc.
 4. Project Structure Summary
my-app/
 ├─ src/
 │   ├─ backend/        <-- Express + TypeScript backend
 │   │   ├─ routes/     <-- auth, listings, messaging API routes
 │   │   ├─ data/       <-- users_data.json (local user database)
 │   │   └─ server.ts   <-- backend entrypoint
 │   ├─ components/     <-- React UI components
 │   └─ App.tsx
 ├─ package.json
 ├─ tsconfig.backend.json
 ├─ vite.config.ts


The backend uses a simple file-based JSON store (users_data.json).
No SQL or Prisma setup is required for this version.

✅ 5. Running the Application

You must run backend and frontend in two separate terminals.

🟦 5.1 Start the Backend

From inside my-app:

npm run backend


You should see:

Backend running on http://localhost:4000


Your backend routes include:

POST /api/auth/register
POST /api/auth/verify
POST /api/auth/login
POST /api/auth/logout
GET  /api/auth/me

GET  /api/listings      (dummy data for demo)
GET  /api/messaging     (wired endpoint)


Leave this terminal running.

 5.2 Start the Frontend

Open a second terminal, also inside my-app, then run:

npm run dev


You will see:

VITE v6.x.x  ready
➜  Local: http://localhost:3000/


Open that URL in your browser.

6. Using the App
6.1 Sign Up

Go to Sign Up tab.

Enter:
Username
Email
Password

Leave Verification Token empty.
Click Register.

A message will appear showing:
"Registered! Verification token: <uuid>"


Copy the token.

 6.2 Verify Your Account

Ensure the same username is still in the field.

Paste the verification token.

Click Verify Email.

You should see:

Email verified successfully!

6.3 Login

Go to Login tab.

Enter username + password.

Click Login.

If successful:

You will see: "Login successful!"

The UI will switch to your logged-in experience.

You can also click Get Current User to test /api/auth/me.

IF LOGIN FAILS WE HAVE ANOTHER BUTTON THAT LETS YOU LOGIN VIA A DUMMY ACCOUNT

7. Features Overview
Authentication Flow

Register → Verify → Login

User data stored in src/backend/data/users_data.json

Passwords hashed with bcrypt

My Listings

Fetches listings from /api/listings

Edit / Add / Delete available in frontend state

Dummy backend data included

Messaging

Frontend UI complete

Hits /api/messaging backend route (ready for expansion)

Known Limitations


Login may sometimes not work therefore we have the option for a dummy account login, the button is right under reigister button 
Listings & messages are not persisted in a database.
users_data.json grows as you register new accounts.
Some features are UI prototypes (e.g., notifications, dashboard metrics).
Backend is not deployed; app runs locally only.
