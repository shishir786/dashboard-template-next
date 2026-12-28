# Dashboard Template

A starting point for admin dashboards: stat cards, charts, data tables, CRUD modals, settings pages and an auth flow, ready to be connected to your own backend.

**Stack:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Radix UI, Recharts 3, Tiptap, lucide-react.

## Quick start

Requires Node.js 20.9 or newer and [pnpm](https://pnpm.io).

```bash
pnpm install
cp .env.example .env.local   # set your API URL
pnpm dev
```

Open http://localhost:3000. You are redirected to `/login`; in the template, any valid email with a password of 6+ characters signs you in.

## Scripts

| Command | What it does |
| --- | --- |
| `pnpm dev` | Start the development server |
| `pnpm build` | Production build (includes type checking) |
| `pnpm start` | Serve the production build |
| `pnpm format` | Format with Prettier |
| `pnpm format:check` | Check formatting |

## Pages

| Route | Content |
| --- | --- |
| `/` | Stat cards, charts, calendar, recent users |
| `/users`, `/admins` | Lists with search, view and block |
| `/category`, `/products`, `/blogs` | Content management with modals |
| `/earnings`, `/subscription` | Revenue, transactions and plans |
| `/reports` | User reports and their status |
| `/chats`, `/notifications`, `/profile` | Messaging, notifications, account |
| `/settings/*` | About, FAQ, privacy, terms, change password |
| `/login`, `/forgot-password`, `/verify-otp`, `/reset-password` | Auth flow |

## Project structure

```
src/
  app/          one folder per route, with its modals beside it
  components/   dashboard widgets
    common/     sidebar, navbar, table header and pagination
    ui/         base components (button, card, dialog, chart, ...)
  context/      notifications
  lib/          api.ts, session.ts, utils.ts
  proxy.ts      redirects signed-out visitors to /login
```

## Make it your own

- **Brand:** replace `public/logo.png` and `src/app/favicon.ico`; change the name in `components/common/AppSidebar.tsx` and `Navbar.tsx`; set the title in `app/layout.tsx`.
- **Menu:** edit the items in `components/common/AppSidebar.tsx`.
- **Colors:** theme variables, including `--chart-1` to `--chart-5`, are in `app/globals.css` for light and dark.
- **New page:** add `src/app/<name>/page.tsx` and a sidebar item. It is protected automatically.

### Home page widgets

| Component | Use |
| --- | --- |
| `StatCards` | Headline numbers with month-on-month change |
| `UserRatio` | Monthly bar chart with year selector |
| `EarningChart` | Area chart |
| `OrdersChart` | Two-series grouped bar chart |
| `ProgressList` | Labelled percentage bars, for shares or goals |
| `RecentUser` | Table with actions |

Delete what a project does not need from `src/app/page.tsx`.

## Connecting a backend

All data is **sample data** inside the components and pages. Replace it using the helper in `src/lib/api.ts`, which prefixes `NEXT_PUBLIC_API_URL`, sends cookies and throws on non-2xx responses:

```ts
import { api } from "@/lib/api";

type User = { id: string; name: string };
const users = await api<User[]>("/users");
```

## Authentication

**The included auth is a placeholder and not secure.** `lib/session.ts` sets a plain cookie, and `proxy.ts` only checks that it exists. Before going live:

1. Call your login endpoint in `app/(auth)/login/page.tsx`, and start the session only on success.
2. Have the backend set an `HttpOnly` cookie and verify it on every API request.
3. Implement the forgot-password, OTP and reset-password calls.

## Known limits

- There is no test or lint setup.
