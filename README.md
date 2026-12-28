# vishwajeetbedse.github.io

Personal website written directly on a full-page ruled graph sheet in monochrome, with custom `/projects/<slug>` pages, a hidden Notion-style admin editor, reusable project templates, and automated GitHub open-source syncing — designed to keep Git commits at **zero** when editing content.

## Files

- `index.html` — App shell and GitHub Pages redirect handler
- `404.html` — Keeps `/projects/<slug>` and `/admin` working on refresh on GitHub Pages
- `styles.css` — Pure monochrome ruled grid with exact baseline alignment (`28px` line height, rule at `20px`), warm GitHub heatmap colors, and admin workspace styles
- `site-data.json` — Default seed data (profile, about, stack, links, projects, templates)
- `app.js` — Client router, Notion-style block editor, templates, Trash/Undo, GitHub heatmap & OSS auto-sync, and optional Supabase live sync
- `.nojekyll` — Disables Jekyll on GitHub Pages

## Controls (Notion-style Admin)

Press `Ctrl/⌘ + E` (or visit `/admin`) to open the workspace:

- Edit **Profile**, **About**, **Stack**, and **Links**
- Manage **Projects** in Table or Cards view (search, filter, inline status, duplicate, delete to Trash with Undo)
- Create projects from **Templates** (`Tool / CLI`, `Web App`, `Browser Extension`, `Systems / Low-Level`, `Blank Page`) or save any project as a new template
- Edit custom **`/projects/<slug>`** pages with blocks (`Heading`, `Text`, `Bullet`, `Number`, `Checklist`, `Callout`, `Code`, `Image URL`, `Divider`) — type `/` in an empty block for the quick menu
- **Open Source Feed**: automatically fetches your public GitHub repos and merged PRs (cached locally), with one-click **Promote to page** to turn any contribution into a full project page

## Auth Password & Live Database (Supabase, 0 Git Commits)

Connected to Supabase project **`vishwajeetbedse-site`** (`ap-south-1`, Mumbai):

- Table: `public.portfolio_site` (row `id = 'main'`)
- Grants: `anon` has `SELECT` only; `authenticated` has `SELECT, INSERT, UPDATE, DELETE`
- RLS: public read for everyone; writes locked strictly to your owner user **UUID** (`auth.uid()`)
- Public config: [supabase-config.js](supabase-config.js) (publishable key + URL only; no owner email exposed)
- SQL reference: [supabase/schema.sql](supabase/schema.sql)

Press `Ctrl/⌘ + E` (or visit `/admin`) and sign in with your Auth email & password. Sessions are validated server-side with `/auth/v1/user` and revoked on sign-out via `/auth/v1/logout`. Edits auto-save straight to Postgres with **0 Git commits**.

## Preview Locally

Open `index.html` directly (hash routing fallback is built in), or serve it so clean `/projects/<slug>` paths work locally:

```sh
python -m http.server 8000
```
