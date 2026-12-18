# Muhammad Salman Portfolio

Personal portfolio, web CV, and content dashboard. The public site shows projects, education, skills, and experience. The authenticated dashboard manages portfolio content. The site also offers a chat assistant that answers from portfolio information.

[Visit the portfolio](https://muhammadsalman.tech)

## Run locally

Use Node.js 22.12 or newer, npm, and a development Supabase project. Copy these variable names into a local `.env.local` and fill in the development values:

```dotenv
VITE_SUPABASE_URL=
VITE_SUPABASE_PUBLISHABLE_KEY=
```

Apply the SQL in [supabase/migrations](supabase/migrations) to your development database and configure an account authorized to use the admin area. Keep server-side keys out of browser variables. Server integrations read `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` where needed. Set `GROQ_API_KEY` on the server to enable Groq replies. `GROQ_MODEL` is optional. The chat code has a portfolio-facts fallback.

```sh
npm ci
npm run dev
```

Use the URL printed by Vite. Run `npm run build` for a production build and `npm run lint` for lint checks.

## Routes and source

| Route | Purpose |
| --- | --- |
| `/` | Public portfolio |
| `/cv` | Web CV |
| `/auth` | Sign-in |
| `/admin` | Authenticated content dashboard |
| `/api/chat` | Portfolio assistant endpoint |

The app uses React, TypeScript, TanStack Start, Vite, and Supabase. See [routes](src/routes), the [Supabase integration](src/integrations/supabase), and the [chat implementation](src/lib/portfolio-chat.server.ts).
