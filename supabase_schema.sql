-- ================================================
-- TaskFlow — Supabase Schema
-- Run this in your Supabase SQL Editor
-- ================================================

-- Create the tasks table
CREATE TABLE tasks (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  task_text   TEXT NOT NULL,
  is_completed BOOLEAN NOT NULL DEFAULT FALSE,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Enable Row Level Security (RLS)
ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;

-- Policy: allow all operations (open access — no auth required)
-- If you add authentication later, replace this with user-scoped policies
CREATE POLICY "Allow all access to tasks"
  ON tasks
  FOR ALL
  USING (TRUE)
  WITH CHECK (TRUE);

-- Optional: index for faster ordering by created_at
CREATE INDEX idx_tasks_created_at ON tasks (created_at DESC);
