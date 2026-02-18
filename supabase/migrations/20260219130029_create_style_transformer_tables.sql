/*
  # AI Style Transformer Database Schema

  ## Overview
  This migration creates the database schema for the AI Style Transformer platform,
  enabling users to save custom style presets and maintain a history of their transformations.

  ## New Tables

  ### 1. `style_presets`
  Stores user-created and default style transformation presets.
  - `id` (uuid, primary key) - Unique identifier for the preset
  - `name` (text, not null) - Display name of the style preset
  - `description` (text) - Optional description of the style
  - `prompt_template` (text, not null) - AI prompt template for transformation
  - `icon` (text) - Icon identifier for UI display
  - `color` (text) - Color theme for the preset
  - `is_default` (boolean, default false) - Whether this is a system default
  - `user_id` (uuid, nullable) - Owner of custom presets (null for defaults)
  - `is_favorite` (boolean, default false) - User-favorited presets
  - `created_at` (timestamptz) - Creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp

  ### 2. `transformation_history`
  Maintains a record of all text transformations performed by users.
  - `id` (uuid, primary key) - Unique identifier for the transformation
  - `user_id` (uuid, nullable) - User who performed the transformation
  - `original_text` (text, not null) - Original input text
  - `transformed_text` (text, not null) - AI-transformed output
  - `style_name` (text, not null) - Name of the style used
  - `preset_id` (uuid, nullable) - Reference to style preset used
  - `is_favorite` (boolean, default false) - User-favorited transformations
  - `created_at` (timestamptz) - Transformation timestamp

  ## Security
  - Row Level Security (RLS) enabled on all tables
  - Public read access to default style presets
  - Authenticated users can manage their own presets and history
  - Anonymous users can use the app but cannot save data

  ## Indexes
  - Indexes on user_id columns for efficient querying
  - Index on created_at for history sorting
*/

-- Create style_presets table
CREATE TABLE IF NOT EXISTS style_presets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text,
  prompt_template text NOT NULL,
  icon text DEFAULT 'sparkles',
  color text DEFAULT '#6366f1',
  is_default boolean DEFAULT false,
  user_id uuid,
  is_favorite boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create transformation_history table
CREATE TABLE IF NOT EXISTS transformation_history (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid,
  original_text text NOT NULL,
  transformed_text text NOT NULL,
  style_name text NOT NULL,
  preset_id uuid REFERENCES style_presets(id) ON DELETE SET NULL,
  is_favorite boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_style_presets_user_id ON style_presets(user_id);
CREATE INDEX IF NOT EXISTS idx_style_presets_is_default ON style_presets(is_default);
CREATE INDEX IF NOT EXISTS idx_transformation_history_user_id ON transformation_history(user_id);
CREATE INDEX IF NOT EXISTS idx_transformation_history_created_at ON transformation_history(created_at DESC);

-- Enable Row Level Security
ALTER TABLE style_presets ENABLE ROW LEVEL SECURITY;
ALTER TABLE transformation_history ENABLE ROW LEVEL SECURITY;

-- RLS Policies for style_presets

-- Anyone can view default presets
CREATE POLICY "Anyone can view default style presets"
  ON style_presets FOR SELECT
  USING (is_default = true);

-- Authenticated users can view their own custom presets
CREATE POLICY "Users can view own custom presets"
  ON style_presets FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

-- Authenticated users can create their own presets
CREATE POLICY "Users can create own presets"
  ON style_presets FOR INSERT
  TO authenticated
  WITH CHECK (user_id = auth.uid());

-- Authenticated users can update their own presets
CREATE POLICY "Users can update own presets"
  ON style_presets FOR UPDATE
  TO authenticated
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

-- Authenticated users can delete their own presets
CREATE POLICY "Users can delete own presets"
  ON style_presets FOR DELETE
  TO authenticated
  USING (user_id = auth.uid());

-- RLS Policies for transformation_history

-- Authenticated users can view their own history
CREATE POLICY "Users can view own transformation history"
  ON transformation_history FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

-- Authenticated users can create history entries
CREATE POLICY "Users can create transformation history"
  ON transformation_history FOR INSERT
  TO authenticated
  WITH CHECK (user_id = auth.uid());

-- Authenticated users can update their own history (for favorites)
CREATE POLICY "Users can update own transformation history"
  ON transformation_history FOR UPDATE
  TO authenticated
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

-- Authenticated users can delete their own history
CREATE POLICY "Users can delete own transformation history"
  ON transformation_history FOR DELETE
  TO authenticated
  USING (user_id = auth.uid());

-- Insert default style presets
INSERT INTO style_presets (name, description, prompt_template, icon, color, is_default) VALUES
  ('Formal', 'Professional and polished business writing', 'Rewrite the following text in a formal, professional, and polished business style. Maintain the core message but elevate the language and tone:', 'briefcase', '#1e40af', true),
  ('Gamer', 'Epic gaming lingo with energy and excitement', 'Rewrite the following text in an energetic gamer style, using gaming terminology, memes, and enthusiastic language. Make it sound like a gaming streamer:', 'gamepad-2', '#7c3aed', true),
  ('Poetic', 'Lyrical and artistic with metaphors and imagery', 'Rewrite the following text in a poetic and lyrical style, using metaphors, imagery, and flowing language. Make it beautiful and artistic:', 'feather', '#ec4899', true),
  ('CEO', 'Direct, strategic, and leadership-focused', 'Rewrite the following text in a CEO/executive style - direct, strategic, confident, and leadership-focused. Use powerful and decisive language:', 'crown', '#f59e0b', true),
  ('Funny', 'Humorous and entertaining with wit', 'Rewrite the following text in a funny and humorous style. Add jokes, puns, and witty observations while keeping the core message. Make it entertaining:', 'laugh', '#10b981', true),
  ('Casual', 'Relaxed and conversational everyday speech', 'Rewrite the following text in a casual, relaxed, and conversational style. Use everyday language and friendly tone:', 'message-circle', '#06b6d4', true),
  ('Academic', 'Scholarly with citations and formal analysis', 'Rewrite the following text in an academic and scholarly style. Use formal language, structured arguments, and analytical tone:', 'graduation-cap', '#6366f1', true),
  ('Pirate', 'Swashbuckling sea dog adventure speak', 'Rewrite the following text in pirate speak, with "ahoy", "matey", nautical terms, and swashbuckling adventure language:', 'anchor', '#ef4444', true);
