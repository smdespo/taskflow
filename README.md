# TaskFlow — React + Supabase Task Tracker

A clean, production-ready daily task tracking app built with React and Supabase.

---

## Project Structure

```
taskflow/
├── index.html                  # HTML entry point (loads Google Fonts)
├── vite.config.js              # Vite bundler config
├── package.json
├── .env.example                # Template for environment variables
├── supabase_schema.sql         # Run this in Supabase SQL Editor
└── src/
    ├── main.jsx                # React entry point
    ├── App.jsx                 # Root dashboard component
    ├── index.css               # All styles (CSS variables + layout)
    ├── lib/
    │   └── supabase.js         # Supabase client (single instance)
    ├── hooks/
    │   └── useTasks.js         # All CRUD + real-time logic
    └── components/
        ├── TaskInput.jsx       # Add task form
        ├── TaskItem.jsx        # Individual task row
        └── FilterBar.jsx       # All / Pending / Completed filter
```

---

## Step-by-Step Setup

### 1. Create a Supabase Project

1. Go to [https://app.supabase.com](https://app.supabase.com) and sign up / log in
2. Click **New Project**, give it a name (e.g. `taskflow`), choose a region, set a password
3. Wait ~1 minute for the project to provision

### 2. Create the Database Table

1. In your Supabase project, open **SQL Editor** (left sidebar)
2. Click **New query**
3. Paste the contents of `supabase_schema.sql` and click **Run**
4. You should see `Success` — the `tasks` table is created with RLS enabled

### 3. Get Your API Keys

1. Go to **Project Settings → API** (gear icon in sidebar)
2. Copy:
   - **Project URL** (looks like `https://xxxx.supabase.co`)
   - **anon / public key** (safe to use in the browser)

### 4. Configure Environment Variables

```bash
cp .env.example .env.local
```

Open `.env.local` and fill in your values:

```
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

> `.env.local` is ignored by git — never commit your keys!

### 5. Install Dependencies & Run

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Enable Real-time (Required for live updates)

1. In Supabase dashboard → **Database → Replication**
2. Under **Supabase Realtime**, find the `tasks` table
3. Toggle it **ON**

This enables instant UI updates when tasks change — no page refresh needed.

---

## Features

| Feature | Details |
|---|---|
| Add tasks | Type + press Enter or click Add |
| Complete tasks | Click the checkbox — green tick appears, text strikes through |
| Delete tasks | Hover a task → X button appears |
| Filter tasks | All / Pending / Completed tabs with counts |
| Progress bar | Visual completion percentage |
| Real-time sync | Changes reflect instantly via Supabase subscriptions |
| Responsive | Works on mobile and desktop |

---

## Build for Production

```bash
npm run build      # outputs to dist/
npm run preview    # local preview of production build
```

Deploy the `dist/` folder to **Vercel**, **Netlify**, **Cloudflare Pages**, etc.
Set your `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` as environment variables in your hosting platform.

---

## Optional Improvements

- **Authentication**: Add Supabase Auth (email/password or magic link) and scope tasks per user with a `user_id` column and RLS policies
- **Due dates**: Add a `due_at` column and a date picker in `TaskInput`
- **Priority levels**: Add a `priority` column (low/medium/high) with color coding
- **Drag to reorder**: Add a `position` column and use `@dnd-kit/core`
- **Dark mode**: Swap CSS variables based on `prefers-color-scheme`
