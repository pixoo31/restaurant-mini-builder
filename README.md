# 🍽️ MenuDrop — Restaurant Mini Builder

A SaaS web app that lets restaurant owners create a public menu page in minutes.

**Stack:** Next.js 14 · TypeScript · Tailwind CSS · Supabase

---

## Quick Start

### 1. Clone & install

```bash
git clone <repo>
cd restaurant-mini-builder
npm install
```

### 2. Set up Supabase

1. Create a free project at [supabase.com](https://supabase.com)
2. Go to **SQL Editor** and run the contents of `supabase-schema.sql`
3. Copy your project URL and anon key from **Settings → API**

### 3. Configure env

```bash
cp .env.local.example .env.local
# Fill in your Supabase URL and anon key
```

### 4. Run dev server

```bash
npm run dev
# → http://localhost:3000
```

---

## Routes

| Route | Description |
|---|---|
| `/` | Landing page |
| `/signup` | Create account |
| `/login` | Sign in |
| `/dashboard` | Owner overview |
| `/dashboard/restaurant` | Edit restaurant + menu |
| `/restaurant/[slug]` | Public menu page |
| `/restaurant/demo` | Demo page (no auth needed) |

---

## Deploy to Vercel

1. Push to GitHub
2. Import at [vercel.com/new](https://vercel.com/new)
3. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` as environment variables
4. Deploy ✅

---

## Database Schema

Run `supabase-schema.sql` in your Supabase SQL editor. It creates:

- `restaurants` — restaurant profiles with RLS policies
- `menu_items` — menu items linked to restaurants with RLS policies

Row Level Security ensures owners can only edit their own data. Public can read all restaurants and menu items (for the public page).
