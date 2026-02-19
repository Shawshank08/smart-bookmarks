# Smart Bookmarks

This is a simple bookmark manager built using Next.js (App Router) and Supabase.

Users can log in with Google, add bookmarks, delete them, and see updates in real time across multiple tabs.

## Tech Used

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Supabase (Auth, Postgres, Realtime)

## What I Built

- Google OAuth login using Supabase
- `bookmarks` table linked to `auth.users`
- Row Level Security (RLS) so users can only access their own bookmarks
- Real-time updates using Supabase Realtime
- Add and delete bookmark functionality
- Basic UI with loading states

## How User Privacy Is Handled

I enabled Row Level Security on the `bookmarks` table and added policies like:
 auth.uid() = user_id

for SELECT, INSERT (with check), and DELETE.

This ensures that even if someone tries to query the database directly, they can only access their own data.

## Real-Time Updates

I subscribed to `postgres_changes` events for the `bookmarks` table.

When an INSERT or DELETE happens, the app refreshes the list so that multiple open tabs stay in sync without refreshing.

## Challenges I Faced

- Understanding the difference between frontend filtering and real database security.
- Setting up OAuth correctly (redirect URLs and provider settings).
- Fixing a bug where realtime stopped working because of incorrect cleanup in `useEffect`.
- Initially used `any` in TypeScript and later refactored to proper types.

## What I Would Improve With More Time

- Add edit functionality
- Add pagination
- Improve validation and error handling
- Add optimistic UI updates

---

Overall, I focused more on correctness and security rather than adding too many features.
