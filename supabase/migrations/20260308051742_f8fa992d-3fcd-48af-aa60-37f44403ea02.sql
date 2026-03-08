
-- Create testimonies table
CREATE TABLE public.testimonies (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT,
  course TEXT,
  message TEXT NOT NULL,
  approved BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.testimonies ENABLE ROW LEVEL SECURITY;

-- Anyone can submit a testimony
CREATE POLICY "Anyone can insert testimonies"
ON public.testimonies
FOR INSERT
TO anon, authenticated
WITH CHECK (true);

-- Only approved testimonies are publicly readable
CREATE POLICY "Approved testimonies are public"
ON public.testimonies
FOR SELECT
TO anon, authenticated
USING (approved = true);
