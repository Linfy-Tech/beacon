# Linfy Beacon

**We make invisible businesses findable.**

Linfy Beacon discovers local South African businesses with no website or an outdated one and reaches out with a personalized fix. Built for Helderberg, expanding across Africa.

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| Styling | Tailwind CSS |
| Fonts | Bricolage Grotesque, DM Sans, DM Mono |
| Database | Supabase (waitlist table) |
| Hosting | Vercel |

## Getting Started

```bash
npm install
cp .env.example .env.local   # fill in Supabase credentials
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anonymous key |

## Deploy

Pushes to `main` auto-deploy via Vercel. Manual deploy:

```bash
vercel --prod
```

## License

Proprietary. Linfy Tech Solutions, Strand, Cape Town.
