# Snehil Priyam — Portfolio Website

Personal portfolio for **Snehil Priyam** (Python Developer & Aspiring AI/ML Engineer), built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, Lucide Icons, and a FastAPI contact backend.

## Quick Start

### Start Frontend + Backend Together
```bash
npm install
npm run dev
```
This runs `scripts/dev.mjs`, starting both the FastAPI backend (`http://127.0.0.1:8000`) and Vite frontend (`http://127.0.0.1:5173`), with `/api/*` requests automatically proxied to FastAPI.

To run them separately:
- Frontend only: `npm run dev:frontend`
- Backend only: `npm run dev:backend` (or `.venv/bin/uvicorn backend.main:app --host 127.0.0.1 --port 8000 --reload`)

### Backend Setup (One-Time Python Environment & `.env`)
```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r backend/requirements.txt
cp .env.example .env
# Fill in SMTP or Resend credentials inside .env
```

Build frontend for production:
```bash
npm run build
```

---

## Configuration Guide

### 1. Contact Form Backend (`.env`)
Copy `.env.example` to `.env` (never commit `.env` to Git) and configure **one** email provider:

- **Option A — SMTP (e.g. Gmail App Password):**
  - `SMTP_HOST=smtp.gmail.com`
  - `SMTP_PORT=587`
  - `SMTP_USERNAME=your_email@gmail.com`
  - `SMTP_PASSWORD=your_app_password`
  - `SENDER_EMAIL=your_email@gmail.com`
  - `RECEIVER_EMAIL=snehilpriyam.in@gmail.com`
- **Option B — Resend:**
  - `RESEND_API_KEY=re_...`
  - `SENDER_EMAIL=Portfolio Contact <onboarding@resend.dev>`
  - `RECEIVER_EMAIL=snehilpriyam.in@gmail.com`

### 2. Theme Colors (`src/index.css`)
All colors are centralized in `:root` CSS variables inside `src/index.css`.

### 3. Resume PDF (`public/assets/resume/`)
`src/config/resume.ts` points to `/assets/resume/Snehil_Priyam_Resume.pdf`.

### 4. Projects, Skills, Education & Profile
- Projects: `src/data/projects.ts` (collaborators use `{ name, linkedin }` objects)
- Skills: `src/data/skills.ts`
- Education: `src/data/education.ts`
- Profile & Portrait Photo: `src/config/site.ts`
