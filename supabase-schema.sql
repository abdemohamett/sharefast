-- Sharefast Waitlist Database Schema
-- Run this in your Supabase SQL editor

-- Create waitlist_emails table
CREATE TABLE IF NOT EXISTS waitlist_emails (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index on email for faster lookups
CREATE INDEX IF NOT EXISTS idx_waitlist_emails_email ON waitlist_emails(email);

-- Create index on created_at for analytics
CREATE INDEX IF NOT EXISTS idx_waitlist_emails_created_at ON waitlist_emails(created_at);

-- Add RLS (Row Level Security) policies if needed
-- ALTER TABLE waitlist_emails ENABLE ROW LEVEL SECURITY;

-- Grant permissions (adjust based on your Supabase setup)
-- GRANT ALL ON waitlist_emails TO authenticated;
-- GRANT ALL ON waitlist_emails TO anon;
