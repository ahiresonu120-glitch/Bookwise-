# Bookwise — Book Summary Library

A responsive public book-summary library with online PDF preview, downloads, and a private admin dashboard.

## Included
- Public searchable library and book detail pages
- PDF preview in browser and download link
- Email/password administrator sign-in
- Admin-only upload and delete controls
- Supabase database + public PDF storage bucket
- Row Level Security policies protect book mutations and uploads

## Setup (one time)
1. Create a project at https://supabase.com (free tier may have storage/bandwidth limits).
2. In Supabase, open **SQL Editor**, paste and run `supabase/setup.sql`.
3. Open **Authentication > Users** and create your administrator user with your email and a strong password.
4. In SQL Editor, run the admin-role statement at the bottom of `supabase/setup.sql`, replacing `YOUR-ADMIN-EMAIL@example.com` with your exact sign-in email. This writes the role into protected `app_metadata`; do not use user-editable `user_metadata`.
5. Copy `.env.example` to `.env.local` and fill in your Supabase **Project URL** and **anon/public key** from Project Settings > API.
6. Install Node.js 20+ and run:
   ```bash
   npm install
   npm run dev
   ```
7. Open http://localhost:3000. Admin sign-in is at `/login`.

## Publish online
Deploy this project to Vercel (or another Next.js host), import the repository, and add the two environment variables from `.env.local` in the host's project settings. Deploy and use your public domain.

## Admin use
Sign in at `/login`, then upload a PDF (maximum 25 MB), enter its title and details, and choose **Publish summary**. Visitors can read and download it from the public library.

## Security notes
- Never put a Supabase `service_role` key in browser code or commit it to Git.
- The public anon key is designed for browser use; RLS policies enforce who can write.
- The storage bucket is public so readers can preview/download PDFs. Anyone with a PDF URL can access that PDF.
- Admin permissions are stored in Supabase `app_metadata`, not user-editable profile metadata.
- Add your own privacy policy and terms before public launch. Review your hosting and Supabase usage limits.
- Only upload summaries and cover images you own or have permission to distribute. Avoid uploading complete copyrighted books without authorization.
