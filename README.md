# Smart Bookmark App

## Tech Stack
- Next.js (App Router)
- Supabase (Auth, Postgres, Realtime)
- Tailwind CSS
- TypeScript

## Features
- Google OAuth login
- User-specific bookmarks (secured with RLS)
- Add & Delete bookmarks
- Real-time updates across tabs
- Clean responsive UI

## Database Security
Row Level Security policies ensure:
- Users can only view their own bookmarks
- Users can only insert their own bookmarks
- Users can only delete their own bookmarks

Policy Example:
auth.uid() = user_id

## Realtime
Subscribed to Postgres changes using Supabase Realtime.
Updates propagate instantly across sessions.

## Challenges Faced
- OAuth redirect configuration
- Understanding RLS with auth.uid()
- Managing realtime subscription lifecycle

## Improvements If Given More Time
- Pagination
- Edit bookmark feature
- Optimistic UI updates
- Input validation & URL normalization
