# RestroBuilder 🍽️

A modern, multi-tenant restaurant website builder and management platform built for restaurants, cafes, and food businesses.

> 📘 **Looking for setup instructions?**  
> • Download the print-ready PDF: **[`RestroBuilder_Setup_Guide.pdf`](./RestroBuilder_Setup_Guide.pdf)**  
> • Read the Markdown guide: **[`SETUP_GUIDE.md`](./SETUP_GUIDE.md)**

---

## 🚧 Project Status
⚠️ This project is currently in the **development phase**.  
New features and improvements are being actively worked on.

<img width="1366" height="1795" alt="Restrobuilder Preview" src="https://github.com/user-attachments/assets/e5476e9b-6c4e-49fd-a2a1-6b5c6be0cef9" />

---

## 🚀 Quick Start (Summary)

### 1. Prerequisites
- Node.js (v18.x, v20.x, or v22.x LTS)
- Git
- PostgreSQL (Neon.tech cloud database or local PostgreSQL)

### 2. Backend Setup
```bash
cd server
npm install
# Copy .env.example to .env and insert your DATABASE_URL
cp .env.example .env
npx prisma generate
npx prisma db push
npm run dev
# Running on http://localhost:8000
```

### 3. Frontend Setup (in a separate terminal)
```bash
cd client
npm install
npm run dev
# Running on http://localhost:3000
```

For full environment variable configuration, admin credentials, database migration options, and troubleshooting, refer to **[`RestroBuilder_Setup_Guide.pdf`](./RestroBuilder_Setup_Guide.pdf)** or **[`SETUP_GUIDE.md`](./SETUP_GUIDE.md)**.
