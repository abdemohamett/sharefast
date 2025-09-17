# Sharefast Waitlist Setup Instructions

## 1. Supabase Setup

1. Create a new Supabase project at [supabase.com](https://supabase.com)
2. Go to your project's SQL Editor
3. Run the SQL from `supabase-schema.sql` to create the waitlist_emails table

## 2. Environment Variables

Create a `.env.local` file in your project root with:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

Get these values from:
- Supabase Dashboard → Settings → API
- Project URL: `https://your-project.supabase.co`
- Anon Key: The `anon` `public` key

## 3. Database Schema

The waitlist_emails table includes:
- `id` (UUID, primary key)
- `name` (text, required)
- `email` (text, unique, required)
- `created_at` (timestamp, auto-generated)

## 4. Features Implemented

✅ **Form Validation**
- Client-side validation for name and email
- Server-side validation and sanitization
- Email format validation

✅ **Duplicate Email Handling**
- Database unique constraint on email
- Friendly error message: "This email is already on the waitlist."
- HTTP 409 status for duplicates

✅ **UI States**
- Loading state with spinner and "Joining..." text
- Success state with green confirmation message
- Error state with red error message
- Form resets on successful submission

✅ **API Endpoints**
- `POST /api/waitlist` - Handles form submissions
- Proper error handling and status codes
- JSON responses with messages

## 5. Testing

1. Start the development server: `npm run dev`
2. Fill out the waitlist form
3. Test duplicate email submission
4. Check Supabase dashboard to see stored entries

## 6. Success Metrics

- All valid submissions stored in Supabase
- Duplicate submissions blocked with friendly message
- Zero backend crashes on bad inputs
- Ready to capture 100+ unique emails
