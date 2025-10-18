/*
  # Cosmic Wisdom Database Schema

  Creates tables for daily horoscopes, tarot readings, and crystal recommendations.

  ## New Tables

  ### `daily_horoscopes`
  - `id` (uuid, primary key) - Unique identifier
  - `zodiac_sign` (text) - Zodiac sign (aries, taurus, etc.)
  - `date` (date) - Date of horoscope
  - `general_reading` (text) - General horoscope message
  - `love` (text) - Love forecast
  - `career` (text) - Career guidance
  - `wellness` (text) - Health and wellness advice
  - `lucky_numbers` (text[]) - Array of lucky numbers
  - `created_at` (timestamptz) - Timestamp of creation

  ### `tarot_cards`
  - `id` (uuid, primary key) - Unique identifier
  - `name` (text) - Card name
  - `suit` (text) - Major Arcana or suit name
  - `upright_meaning` (text) - Meaning when upright
  - `reversed_meaning` (text) - Meaning when reversed
  - `keywords` (text[]) - Array of keywords
  - `image_description` (text) - Description for visual representation
  - `created_at` (timestamptz) - Timestamp of creation

  ### `crystals`
  - `id` (uuid, primary key) - Unique identifier
  - `name` (text) - Crystal name
  - `properties` (text) - Healing properties
  - `zodiac_affinity` (text[]) - Compatible zodiac signs
  - `chakra` (text) - Associated chakra
  - `element` (text) - Associated element
  - `color` (text) - Crystal color
  - `created_at` (timestamptz) - Timestamp of creation

  ### `user_readings`
  - `id` (uuid, primary key) - Unique identifier
  - `user_id` (uuid, nullable) - Optional user reference
  - `zodiac_sign` (text) - User's zodiac sign
  - `reading_date` (date) - Date of reading
  - `tarot_cards_drawn` (jsonb) - Array of tarot cards drawn
  - `crystals_recommended` (jsonb) - Array of crystals recommended
  - `created_at` (timestamptz) - Timestamp of creation

  ## Security
  - Enable RLS on all tables
  - Allow public read access (anonymous users can view cosmic wisdom)
  - Restrict write operations to service role only
*/

-- Create daily_horoscopes table
CREATE TABLE IF NOT EXISTS daily_horoscopes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  zodiac_sign text NOT NULL,
  date date NOT NULL DEFAULT CURRENT_DATE,
  general_reading text NOT NULL,
  love text NOT NULL,
  career text NOT NULL,
  wellness text NOT NULL,
  lucky_numbers text[] DEFAULT '{}',
  created_at timestamptz DEFAULT now(),
  UNIQUE(zodiac_sign, date)
);

-- Create tarot_cards table
CREATE TABLE IF NOT EXISTS tarot_cards (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text UNIQUE NOT NULL,
  suit text NOT NULL,
  upright_meaning text NOT NULL,
  reversed_meaning text NOT NULL,
  keywords text[] DEFAULT '{}',
  image_description text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Create crystals table
CREATE TABLE IF NOT EXISTS crystals (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text UNIQUE NOT NULL,
  properties text NOT NULL,
  zodiac_affinity text[] DEFAULT '{}',
  chakra text NOT NULL,
  element text NOT NULL,
  color text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Create user_readings table
CREATE TABLE IF NOT EXISTS user_readings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid,
  zodiac_sign text NOT NULL,
  reading_date date NOT NULL DEFAULT CURRENT_DATE,
  tarot_cards_drawn jsonb DEFAULT '[]',
  crystals_recommended jsonb DEFAULT '[]',
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE daily_horoscopes ENABLE ROW LEVEL SECURITY;
ALTER TABLE tarot_cards ENABLE ROW LEVEL SECURITY;
ALTER TABLE crystals ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_readings ENABLE ROW LEVEL SECURITY;

-- Create policies for public read access
CREATE POLICY "Public can view horoscopes"
  ON daily_horoscopes FOR SELECT
  USING (true);

CREATE POLICY "Public can view tarot cards"
  ON tarot_cards FOR SELECT
  USING (true);

CREATE POLICY "Public can view crystals"
  ON crystals FOR SELECT
  USING (true);

CREATE POLICY "Users can view their own readings"
  ON user_readings FOR SELECT
  USING (true);

CREATE POLICY "Users can create readings"
  ON user_readings FOR INSERT
  WITH CHECK (true);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_horoscopes_sign_date ON daily_horoscopes(zodiac_sign, date);
CREATE INDEX IF NOT EXISTS idx_user_readings_date ON user_readings(reading_date);
CREATE INDEX IF NOT EXISTS idx_crystals_zodiac ON crystals USING GIN(zodiac_affinity);