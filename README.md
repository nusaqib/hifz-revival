# 📖 Hifz Revival

A free website for everyone re-memorizing the Qur'an. Users create accounts, follow a
proven 3-phase plan (revival → sabaq/sabqi/manzil → consolidation), track every page
of their mushaf, keep daily streaks, and see the worldwide community's combined effort.

Interface in **English, اردو, and العربية** (with RTL support). Supports 16-line
Indo-Pak, 15-line Madani, and custom mushaf layouts.

**Stack:** plain HTML/CSS/JS (no build step) + [Supabase](https://supabase.com) for
accounts and sync. Hosts free on GitHub Pages. Works in device-only mode if Supabase
isn't configured.

---

## Deploy your own copy (~15 minutes, everything free)

### 1. Set up Supabase (accounts + database)

1. Create a free account at [supabase.com](https://supabase.com) and create a **New project**
   (any name, e.g. `hifz-revival`; choose a strong database password and save it somewhere).
2. When the project finishes provisioning, open **SQL Editor** (left sidebar) → **New query**.
3. Paste the entire contents of [`supabase/schema.sql`](supabase/schema.sql) and click **Run**.
   You should see "Success. No rows returned".
4. Go to **Project Settings → API** and copy two values:
   - **Project URL** (looks like `https://abcdefgh.supabase.co`)
   - **anon public** key (a long string starting with `eyJ…`)
5. Open `js/config.js` in this folder and paste them in:

   ```js
   const SUPABASE_URL = "https://abcdefgh.supabase.co";
   const SUPABASE_ANON_KEY = "eyJ…";
   ```

   > The anon key is designed to be public — row-level security in the database ensures
   > each user can only ever read and write their own data.

6. *(Recommended)* In **Authentication → Sign In / Up**, you can turn **off** "Confirm email"
   while testing so signups work instantly. Turn it back on before sharing the site publicly.

### 2. Put it on GitHub Pages

1. Create a new repository on GitHub (e.g. `hifz-revival`), public.
2. Upload everything in this folder (`index.html`, `css/`, `js/`, `supabase/`, `README.md`)
   to the repository root — via `git push` or GitHub's **Add file → Upload files**.
3. In the repo: **Settings → Pages → Source: Deploy from a branch**, branch `main`, folder `/ (root)`. Save.
4. After a minute your site is live at `https://<your-username>.github.io/hifz-revival/`.

### 3. Tell Supabase where the site lives

In Supabase: **Authentication → URL Configuration** → set **Site URL** to your GitHub
Pages address. (This makes email confirmation links redirect to your site.)

That's it. Share the link.

---

## Project structure

```
index.html          Page structure (auth screen + 4-tab app)
css/styles.css      All styling, light theme, RTL-aware
js/config.js        ← the only file you must edit (Supabase keys)
js/i18n.js          English / Urdu / Arabic translations, incl. the full plan
js/app.js           Tracker logic, auth, sync, community stats
supabase/schema.sql Database tables, row-level security, signup trigger,
                    global-stats function (run once in Supabase)
```

## How data is stored

- Progress is always cached in the browser (`localStorage`), so the app feels instant
  and works offline once loaded.
- Signed-in users get their full state synced (debounced) to the `progress` table and
  summary numbers (pages done, streak) to `profiles`.
- The **Community** tab calls one `get_global_stats()` database function that returns
  only aggregate totals plus the opt-in leaderboard — nobody's private progress is exposed.
- On first sign-in from a device that already has local progress, the local progress is
  adopted into the account (server data wins if the account already has any).

## Costs & limits

Supabase free tier (as of mid-2026): 50k monthly active users, 500 MB database — a
progress row is ~2–10 KB, so tens of thousands of users fit comfortably. GitHub Pages
is free for public repos. If the project outgrows these, both have paid tiers and the
code needs no changes.

## Ideas for later

- Google/Apple sign-in (enable providers in Supabase, add `signInWithOAuth` buttons)
- Hifz buddy pairing / private groups
- Email reminders via Supabase Edge Functions
- Per-ayah tracking within a page

---

*May Allah make it easy for every reviser. Built with ❤️ as sadaqah jariyah — keep it free.*
