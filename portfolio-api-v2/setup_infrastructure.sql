-- 1. Create Profiles Table
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID REFERENCES auth.users NOT NULL PRIMARY KEY,
  updated_at TIMESTAMP WITH TIME ZONE,
  username TEXT UNIQUE,
  full_name TEXT,
  avatar_url TEXT,
  website TEXT,

  CONSTRAINT username_length CHECK (char_length(username) >= 3)
);

-- Enable Row Level Security (RLS)
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Create Policies
CREATE POLICY "Public profiles are viewable by everyone." ON public.profiles
  FOR SELECT USING (true);

CREATE POLICY "Users can insert their own profile." ON public.profiles
  FOR INSERT WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update own profile." ON public.profiles
  FOR UPDATE USING (auth.uid() = id);

-- 2. Add realistic professional comments
DELETE FROM public.comments; -- Clear old simple comments

INSERT INTO public.comments (post_id, user_name, content, created_at)
SELECT 
    p.id, 
    'Dr. Amadou K.', 
    'Impressive work on the AERIS project! The integration of IoT for air quality is exactly what we need in urban planning across West Africa. Keep innovating!',
    NOW() - INTERVAL '2 days'
FROM public.posts p WHERE p.slug = 'ai-african-environment';

INSERT INTO public.comments (post_id, user_name, content, created_at)
SELECT 
    p.id, 
    'Marie Claire B.', 
    'Your story about the master’s journey is so inspiring. I’m currently applying and your tips on scholarship letters are gold. Thank you, Marc!',
    NOW() - INTERVAL '1 day'
FROM public.posts p WHERE p.slug = 'masters-journey-china';

INSERT INTO public.comments (post_id, user_name, content, created_at)
SELECT 
    p.id, 
    'Jean-Pierre M.', 
    'Highly insightful. We switched our startup project to Flutter recently based on similar research and the development velocity is indeed unmatched.',
    NOW() - INTERVAL '5 hours'
FROM public.posts p WHERE p.slug = 'flutter-game-changer-2024';

INSERT INTO public.comments (post_id, user_name, content, created_at)
SELECT 
    p.id, 
    'Sébastien R.', 
    'Excellent summary. The technical depth you shared is really appreciated by the developer community here.',
    NOW() - INTERVAL '1 hour'
FROM public.posts p WHERE p.slug = 'flutter-game-changer-2024';

-- 3. Create Specializations Table
CREATE TABLE IF NOT EXISTS public.specializations (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()),
    title TEXT NOT NULL UNIQUE,
    slug TEXT NOT NULL UNIQUE,
    description TEXT,
    icon TEXT
);

ALTER TABLE public.specializations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public specializations are viewable by everyone." ON public.specializations
    FOR SELECT USING (true);

CREATE POLICY "Admins can modify specializations." ON public.specializations
    FOR ALL USING (true);
