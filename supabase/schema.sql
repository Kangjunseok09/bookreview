-- SQL Schema for Personal Reading Tracker

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Create 'books' table
create table if not exists public.books (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  author text not null,
  rating smallint check (rating >= 0 and rating <= 5) default 0,
  notes text,
  category text,
  cover_url text,
  added_at timestamptz default now() not null
);

-- Enable Row Level Security (RLS)
alter table public.books enable row level security;

-- Create a policy that allows all operations for now (Public Access)
-- Note: In a production app, you would restrict this to authenticated users.
create policy "Allow public access" 
on public.books for all 
using (true) 
with check (true);

-- Create an index on added_at for faster sorting
create index if not exists books_added_at_idx on public.books (added_at desc);
