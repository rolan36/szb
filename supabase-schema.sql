-- ============================================================
-- Shadowverse Deck Share - Database Schema
-- Run this in Supabase SQL Editor: https://supabase.com/dashboard/project/YOUR_PROJECT/sql
-- ============================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================================
-- PROFILES TABLE (extends auth.users)
-- ============================================================
CREATE TABLE IF NOT EXISTS public.profiles (
  id         UUID        PRIMARY KEY DEFAULT uuid_generate_v4(),
  username   TEXT        UNIQUE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Auto-create profile on user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, username)
  VALUES (NEW.id, NEW.raw_user_meta_data->>'username' OR NEW.email)
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ============================================================
-- DECKS TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS public.decks (
  id          UUID        PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id     UUID        NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  name        TEXT        NOT NULL,
  description TEXT,
  deck_code   TEXT        NOT NULL,
  format      TEXT        DEFAULT 'standard',
  is_public   BOOLEAN     DEFAULT true,
  created_at  TIMESTAMPTZ DEFAULT NOW(),
  updated_at   TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_decks_user_id ON public.decks(user_id);

-- ============================================================
-- BAN RECORDS TABLE (public - no auth required)
-- ============================================================
CREATE TABLE IF NOT EXISTS public.ban_records (
  id          UUID        PRIMARY KEY DEFAULT uuid_generate_v4(),
  player_id   TEXT        NOT NULL,
  guild       TEXT,
  reason      TEXT,
  created_at  TIMESTAMPTZ DEFAULT NOW(),
  reporter_id UUID        REFERENCES public.profiles(id),
  reported_by TEXT        NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_ban_records_player_id ON public.ban_records(player_id);

-- ============================================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================================
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.decks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ban_records ENABLE ROW LEVEL SECURITY;

-- Profiles: anyone can read, only owner can update
CREATE POLICY "Profiles are viewable by everyone" ON public.profiles
  FOR SELECT USING (true);
CREATE POLICY "Users can update own profile" ON public.profiles
  FOR UPDATE USING (auth.uid() = id);

-- Decks: public decks viewable by all, only owner can insert/update/delete
CREATE POLICY "Public decks are viewable by everyone" ON public.decks
  FOR SELECT USING (is_public = true OR auth.uid() = user_id);
CREATE POLICY "Authenticated users can insert decks" ON public.decks
  FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own decks" ON public.decks
  FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own decks" ON public.decks
  FOR DELETE USING (auth.uid() = user_id);

-- Ban records: anyone can read and insert (no auth required for public blacklist)
CREATE POLICY "Ban records are viewable by everyone" ON public.ban_records
  FOR SELECT USING (true);
CREATE POLICY "Anyone can insert ban records" ON public.ban_records
  FOR INSERT WITH CHECK (true);

-- ============================================================
-- Done!
-- ============================================================
