# Deployment Guide

## Vercel Deployment

1. Push to GitHub
2. Import project on Vercel (vercel.com/new)
3. Add environment variables in Vercel dashboard:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY` (optional, for admin operations)
4. Deploy!

## Local Development

1. Clone repo
2. Run `npm install`
3. Copy `.env.example` to `.env.local` and fill in values
4. Run `npm run dev`
