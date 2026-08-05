# Groundswell

Next.js 16 (App Router) port of the single-file `groundswell.jsx` prototype.

## Run it

```bash
npm install
cp .env.example .env.local     # then paste a real key into ANTHROPIC_API_KEY
npm run dev
```

Open http://localhost:3000

## What changed from the prototype

**The API key moved to the server.** The original called `api.anthropic.com`
straight from the browser with no key, which only works inside the Claude
artifact sandbox. Here, every generation posts to `/api/generate`, and that
route attaches `ANTHROPIC_API_KEY` server side. Never expose the key with a
`NEXT_PUBLIC_` prefix.

**Screens became routes.** `screen`/`view` state is gone. `/` is the landing
page, `/auth` signs you in, and everything under `(workspace)` shares the
sidebar shell.

**State persists.** Theme, session, credits and history live in localStorage
through `WorkspaceProvider`, so a refresh no longer wipes your drafts. Credits
reset on date change, which is what the pricing copy promises.

**Fonts load through `next/font`.** No runtime `<link>` injection, no layout
shift.

Everything else is faithful to the original: same tokens, same prompts, same
local diagnostics, same copy.

## Structure

```
src/
├── app/
│   ├── layout.jsx              root layout, fonts, provider
│   ├── globals.css             tailwind + scrollbars + reduced motion
│   ├── page.jsx                landing
│   ├── auth/page.jsx           sign in / sign up / reset
│   ├── (workspace)/
│   │   ├── layout.jsx          sidebar + topbar shell, auth guard
│   │   ├── dashboard/page.jsx
│   │   ├── youtube/page.jsx
│   │   ├── reddit/page.jsx
│   │   ├── linkedin/page.jsx
│   │   ├── tools/page.jsx
│   │   └── settings/page.jsx
│   └── api/generate/route.js   server proxy to the Anthropic API
├── components/
│   ├── ui/                     Btn, Field, Input, Area, Chips, Meter, Panel,
│   │                           Eyebrow, CopyBtn, Empty, ErrorBar, Toggle,
│   │                           Working, ListCard
│   ├── layout/                 Sidebar, Topbar, Split, ToolHead, Logo
│   ├── landing/                LandingNav, Hero, ToolsSection, Pricing, Faq,
│   │                           SiteFooter
│   ├── auth/                   AuthShell, AuthForm
│   ├── tools/                  YouTubeTool, RedditTool, LinkedInTool,
│   │                           QuickGrid, QuickTool
│   ├── dashboard/              Dashboard, HistoryRow
│   ├── settings/               SettingsPage
│   └── billing/                UpgradeModal
├── context/
│   └── WorkspaceProvider.jsx   theme, session, credits, history
└── lib/
    ├── theme.js                color tokens, channel colors, font stacks
    ├── diagnostics.js          naturalness score and DM spam check
    ├── claude.js               browser helper + JSON parser
    ├── nav.js                  sidebar routes
    ├── quick-tools.js          the twelve small tools and their prompts
    └── content.js              static copy and option lists
```

## Adding a small tool

Append one object to `QUICK` in `src/lib/quick-tools.js`. The fields, the
prompt and the results screen all come from that entry, so no new component is
needed.

## Before you ship

- **Auth is local only.** `AuthForm` accepts anything and writes a user object
  to localStorage. Swap `onDone` for NextAuth, Clerk or Supabase, and move the
  guard in `(workspace)/layout.jsx` to middleware.
- **Billing is simulated.** The upgrade modal flips a boolean. Replace it with
  a real Dodo Payments checkout session and a webhook that sets the plan.
- **Credits are client side**, so they can be edited from devtools. Move them
  to your database alongside the user record.
- **Rate limit `/api/generate`** before it goes public, otherwise your key pays
  for anyone who finds the endpoint.
- **Confirm the model string.** `ANTHROPIC_MODEL` defaults to
  `claude-sonnet-5`. Check the current list at
  https://docs.claude.com/en/docs/about-claude/models and set the env var to
  whatever you actually have access to.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server on :3000 |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
