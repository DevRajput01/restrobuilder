# 🍽️ RestroBuilder — Developer Setup & Onboarding Guide

> **Official Local Development Guide** for setting up RestroBuilder on your laptop after cloning from GitHub.  
> 📄 A high-resolution, print-ready PDF version is also generated at: **[`RestroBuilder_Setup_Guide.pdf`](./RestroBuilder_Setup_Guide.pdf)**.

---

## 📑 Table of Contents
1. [Project Overview & Architecture](#-project-overview--architecture)
2. [Prerequisites](#-prerequisites)
3. [Step 1: Clone the Repository](#-step-1-clone-the-repository)
4. [Step 2: Database Setup (PostgreSQL)](#-step-2-database-setup-postgresql)
5. [Step 3: Backend Server Setup (`server/`)](#-step-3-backend-server-setup-server)
6. [Step 4: Frontend Client Setup (`client/`)](#-step-4-frontend-client-setup-client)
7. [Step 5: Testing & Core App Tour](#-step-5-testing--core-app-tour)
8. [Troubleshooting & FAQs](#-troubleshooting--faqs)
9. [Quick Command Cheatsheet](#-quick-command-cheatsheet)

---

## ⚡ Project Overview & Architecture

**RestroBuilder** is a full-stack multi-tenant platform that enables restaurant owners to create customized, responsive websites, showcase menus, organize categories, manage subscriptions, and accept customer orders.

```
┌───────────────────────────┐         ┌───────────────────────────┐         ┌───────────────────────────┐
│      Frontend Client      │  HTTP   │      Backend Express      │ Prisma  │    PostgreSQL Database    │
│    Next.js 16 + React 19  │ ◄─────► │    Node.js + TypeScript   │ ◄─────► │  Neon Cloud / Local Postgres│
│   http://localhost:3000   │  Proxy  │   http://localhost:8000   │   SQL   │         Port 5432         │
└───────────────────────────┘         └───────────────────────────┘         └───────────────────────────┘
```

- **Frontend (`/client`)**: Next.js 16 (App Router), React 19, Tailwind CSS v4, Lucide Icons, Framer Motion, Axios, React Hook Form, Zod.
- **Backend (`/server`)**: Node.js, Express 5, TypeScript, Prisma ORM, PostgreSQL, JWT Authentication, bcryptjs.

---

## 📦 Prerequisites

Ensure the following are installed on your machine before beginning:

1. **Node.js**: `v18.x`, `v20.x`, or `v22.x LTS` (Includes `npm` and `npx`).  
   *Verify:* `node -v` and `npm -v`
2. **Git**: Installed and configured.  
   *Verify:* `git --version`
3. **PostgreSQL Database**:
   - **Recommended (Cloud):** Free instance on [Neon.tech](https://neon.tech) (instant, zero installation).
   - **Alternative (Local):** PostgreSQL installed locally with pgAdmin or Docker.
4. **Code Editor:** Visual Studio Code (recommended extensions: *Prisma*, *Tailwind CSS IntelliSense*, *ESLint*).

---

## 🚀 Step 1: Clone the Repository

Open your terminal, navigate to your desired directory, and clone the project:

```bash
# 1. Clone the repository
git clone https://github.com/DevRajput01/restrobuilder.git

# 2. Navigate into the root folder
cd restrobuilder

# 3. View the project folders (client and server)
ls
```

---

## 🐘 Step 2: Database Setup (PostgreSQL)

Choose **one** of the two database options:

### Option A: Free Neon.tech Cloud PostgreSQL (Recommended & Fastest)
1. Go to [neon.tech](https://neon.tech) and sign in.
2. Click **Create Project**, name it `restrobuilder`, and select your nearest region.
3. On the project dashboard, copy the **Connection string** (PostgreSQL URI):
   ```text
   postgresql://neondb_owner:YOUR_PASSWORD@ep-xyz-pooler.aws.neon.tech/neondb?sslmode=require
   ```

### Option B: Local PostgreSQL (pgAdmin / Docker)
1. Ensure the PostgreSQL service is running on your machine.
2. Open pgAdmin or `psql` and create a database:
   ```sql
   CREATE DATABASE restrodb;
   ```
3. Your connection URI will be:
   ```text
   postgresql://postgres:your_password@localhost:5432/restrodb?schema=public
   ```

---

## ⚙️ Step 3: Backend Server Setup (`server/`)

Open a new terminal (**Terminal 1**) in the project root:

### 3.1 Navigate and Install Dependencies
```bash
cd server
npm install
```
*(If you encounter peer dependency conflicts with newer node versions, use: `npm install --legacy-peer-deps`)*

### 3.2 Configure Environment Variables
Inside the `server/` directory, create a `.env` file (or copy from `.env.example`):

```bash
# Windows PowerShell:
Copy-Item .env.example .env

# Mac / Linux:
cp .env.example .env
```

Ensure your `server/.env` contains the following:

```env
# 1. PostgreSQL Database URL (Paste your Neon or Local connection string)
DATABASE_URL="postgresql://neondb_owner:YOUR_PASSWORD@ep-xyz-pooler.aws.neon.tech/neondb?sslmode=require"

# 2. Backend Port
PORT=8000

# 3. JWT Secret Key (Any random secure string)
JWT_SECRET="super-secret-restrobuilder-jwt-token-key-change-this"

# 4. Secret Code for Administrator Signup
ADMIN_SECRET_CODE="909090"
```

| Key | Description | Default / Example |
|---|---|---|
| `DATABASE_URL` | PostgreSQL connection string | Neon URL or `postgresql://postgres:...` |
| `PORT` | Port the Express server listens on | `8000` |
| `JWT_SECRET` | Secret key for JWT authentication tokens | Random secure string |
| `ADMIN_SECRET_CODE` | Code required to create an Admin account | `909090` |

### 3.3 Run Prisma Schema Generation & Migrations
```bash
# Generate Prisma Client TypeScript types
npx prisma generate

# Apply migrations to your PostgreSQL database
npx prisma migrate deploy

# (If using a fresh database without migration history, run:)
# npx prisma db push
```

### 3.4 Start the Backend Server
```bash
npm run dev
```

You should see:
```text
[nodemon] starting `ts-node src/index.ts`
✅ Server running on http://localhost:8000
```
> ⚠️ **Keep Terminal 1 running!** Do not close this terminal.

---

## 💻 Step 4: Frontend Client Setup (`client/`)

Open a **second terminal window** (**Terminal 2**):

### 4.1 Navigate and Install Dependencies
```bash
cd client
npm install
```

### 4.2 Configure Client Environment (Optional / Recommended)
Inside the `client/` directory, create a `.env.local` file:

```bash
# Windows PowerShell:
Copy-Item .env.local.example .env.local

# Mac / Linux:
cp .env.local.example .env.local
```

Inside `client/.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

### 4.3 Start the Frontend Development Server
```bash
npm run dev
```

You should see:
```text
▲ Next.js 16.1.6
- Local:        http://localhost:3000
- Environments: .env.local
✓ Starting...
✓ Ready in 1500ms
```

---

## 🧪 Step 5: Testing & Core App Tour

Open your browser and visit **`http://localhost:3000`**:

| Page | URL | Functionality |
|---|---|---|
| **Landing Page** | `http://localhost:3000` | Marketing hero, features showcase, and entry buttons. |
| **Owner Signup** | `http://localhost:3000/signup` | Register as a restaurant owner (Name, Email, Password). |
| **Owner Login** | `http://localhost:3000/login` | Log into your account and retrieve JWT session. |
| **Dashboard** | `http://localhost:3000/dashboard` | Build restaurant profile, configure theme colors, add categories and menu items with prices. |
| **Public Storefront** | `http://localhost:3000/view/[slug]` | The live customer-facing website for your restaurant menu and ordering. |
| **Admin Signup** | `POST http://localhost:8000/api/admin/signup` | Create an admin account passing `adminCode: "909090"`. |
| **Admin Portal** | `http://localhost:3000/admin` | Global platform analytics, users list, and restaurant management. |

---

## 🛠️ Troubleshooting & FAQs

### 1. `Error: EADDRINUSE: address already in use :::8000` (or `:::3000`)
**Cause:** An old node process is still listening on port 8000 or 3000.  
**Fix (Windows):**
```powershell
netstat -ano | findstr :8000
taskkill /PID <PID> /F
```
**Fix (Mac / Linux):**
```bash
lsof -ti:8000 | xargs kill -9
```

### 2. Prisma Database Connection Failure (`P1001` or `ETIMEDOUT`)
**Cause:** Invalid credentials, wrong host, or SSL not enabled.  
**Fix:**
- If using Neon Cloud, ensure `?sslmode=require` is at the end of `DATABASE_URL`.
- If using Local PostgreSQL, check that the PostgreSQL Windows service is running (`Services` → `postgresql-x64` → `Start`).

### 3. CORS Error in Browser Console
**Cause:** Frontend is running on a port other than 3000 (e.g. 3001), or backend CORS is blocked.  
**Fix:** The backend CORS middleware explicitly allows `http://localhost:3000`. Ensure your client is running on port 3000. Kill any other process taking port 3000 and restart `npm run dev`.

### 4. Admin Verification Code Error
**Cause:** `adminCode` submitted does not match `ADMIN_SECRET_CODE` in `server/.env`.  
**Fix:** Check `server/.env` for `ADMIN_SECRET_CODE=909090`. Ensure your request body passes `"adminCode": "909090"`.

### 5. Dependency Peer Conflicts (`npm ERESOLVE`)
**Cause:** React 19 peer dependencies in some third-party packages.  
**Fix:**
```bash
npm install --legacy-peer-deps
```

---

## 📋 Quick Command Cheatsheet

```bash
# --- TERMINAL 1 (BACKEND) ---
cd server
npm install
# Ensure server/.env exists with DATABASE_URL
npx prisma generate
npx prisma db push
npm run dev

# --- TERMINAL 2 (FRONTEND) ---
cd client
npm install
npm run dev

# Open in browser: http://localhost:3000
```
