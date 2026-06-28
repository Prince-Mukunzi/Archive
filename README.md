# CD — Cloud Drive

A modern file management application with a **neobrutalist** UI design. Upload, preview, and organize your files in the cloud with Supabase storage and a PostgreSQL-backed metadata layer.

![Neobrutalism UI](https://img.shields.io/badge/style-neobrutalism-black?style=flat-square)
![Version](https://img.shields.io/badge/version-1.0.0-yellow?style=flat-square)

---

## Features

- **File Upload** — Drag-and-drop or click-to-upload with real-time progress feedback
- **File Preview** — Inline preview for images directly from the file grid
- **Category Filtering** — Filter files by type: images, documents, videos, audio, archives
- **Search** — Real-time search across all stored files
- **File Management** — Download and delete files with a contextual action menu
- **Dashboard Stats** — At-a-glance metrics: total files, storage usage, recent uploads
- **Neobrutalist Design** — Bold borders, hard shadows, and punchy interactions throughout

---

## Tech Stack

| Layer       | Technology                                  |
| ----------- | ------------------------------------------- |
| **Frontend** | React 19, TypeScript, Tailwind CSS 4, Vite 8 |
| **Backend**  | Express 5, Node.js                          |
| **Database** | PostgreSQL via Prisma ORM (with `pg` adapter)|
| **Storage**  | Supabase Storage (S3-compatible buckets)     |

---

## Project Structure

```
Archive/
├── backend/
│   ├── src/
│   │   ├── app.js                 # Express server & API routes
│   │   ├── prisma-client.js       # Prisma client setup with pg adapter
│   │   ├── supabase-client.js     # Supabase client setup
│   │   ├── prisma.config.ts       # Prisma configuration
│   │   └── prisma/
│   │       └── schema.prisma      # Database schema
│   ├── .env.example               # Required environment variables
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── App.tsx                # Main application layout
│   │   ├── main.tsx               # React entry point
│   │   ├── index.css              # Global styles
│   │   ├── types/
│   │   │   └── file.ts            # File type definitions
│   │   └── components/ui/
│   │       ├── header.tsx         # App header with theme toggle
│   │       ├── button.tsx         # Neobrutalist button component
│   │       ├── file-card.tsx      # File display card
│   │       ├── stats-card.tsx     # Dashboard stat card
│   │       ├── category-filter.tsx # Category filter pill
│   │       └── dialog.tsx         # File upload dialog
│   ├── .env.example               # Required environment variables
│   └── package.json
├── .gitignore
└── README.md
```

---

## Getting Started

### Prerequisites

- **Node.js** ≥ 18
- **PostgreSQL** database (or a Supabase project)
- **Supabase** project with a Storage bucket named `files`

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd Archive
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create your `.env` file from the example:

```bash
cp .env.example .env
```

Fill in the values:

| Variable               | Description                           |
| ---------------------- | ------------------------------------- |
| `DATABASE_URL`         | PostgreSQL connection string          |
| `SUPABASE_URL`         | Your Supabase project URL             |
| `SUPABASE_ANON_KEY`    | Supabase anonymous (public) key       |
| `SUPABASE_SERVICE_ROLE`| Supabase service role key             |
| `SUPABASE_BUCKET`      | Storage bucket name (default: `files`)|

Run Prisma migrations and generate the client:

```bash
npx prisma migrate dev --name init
npx prisma generate
```

Start the server:

```bash
npm run dev       # Development (with --watch)
npm start         # Production
```

The API runs on `http://localhost:9000` by default.

### 3. Frontend Setup

```bash
cd frontend
npm install
```

Create your `.env` file:

```bash
cp .env.example .env
```

| Variable       | Description                     |
| -------------- | ------------------------------- |
| `VITE_API_URL` | Backend base URL (e.g. `http://localhost`) |
| `VITE_PORT`    | Backend port (e.g. `9000`)      |

Start the dev server:

```bash
npm run dev
```

The app runs on `http://localhost:5173` by default.

---

## API Reference

### `GET /files`
Returns all files ordered by most recent.

### `GET /files/:id`
Returns a single file by ID.

### `POST /files`
Upload a file. Send as `multipart/form-data` with a `file` field.

**Response:** `201 Created` with the file metadata.

### `DELETE /files/:id`
Deletes a file from both Supabase Storage and the database.

---

## Design System

The UI follows a **neobrutalism** design language:

- **Borders**: `2px solid black` on all interactive elements
- **Shadows**: Hard offset `4px 4px 0px 0px rgba(0,0,0,1)` — no blur
- **Hover**: Shadow disappears, element translates `4px` right and down (push effect)
- **Corners**: Sharp — no border-radius
- **Typography**: Bold (`font-bold` / `font-black`), uppercase labels with wide tracking
- **Accents**: Vibrant color stripes (yellow, sky blue, emerald) for visual hierarchy

---

## License

MIT

---

## Changelog

### v1.0.0 — Initial Release

- File upload, preview, download, and delete
- Category filtering and search
- Dashboard stats cards (total files, storage used, recent uploads)
- Neobrutalist UI design system
- Express REST API with Prisma + Supabase backend
