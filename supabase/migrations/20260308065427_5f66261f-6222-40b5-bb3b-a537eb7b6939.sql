
-- Drop all restrictive policies and recreate as permissive

-- FEEDBACK
DROP POLICY IF EXISTS "Anyone can insert feedback" ON public.feedback;
DROP POLICY IF EXISTS "Feedback is readable by admins" ON public.feedback;

CREATE POLICY "Anyone can insert feedback" ON public.feedback FOR INSERT TO anon, authenticated WITH CHECK (true);
CREATE POLICY "Feedback readable" ON public.feedback FOR SELECT TO anon, authenticated USING (true);

-- WAITLIST
DROP POLICY IF EXISTS "Anyone can join waitlist" ON public.waitlist;
DROP POLICY IF EXISTS "Waitlist readable by admins" ON public.waitlist;

CREATE POLICY "Anyone can join waitlist" ON public.waitlist FOR INSERT TO anon, authenticated WITH CHECK (true);
CREATE POLICY "Waitlist readable" ON public.waitlist FOR SELECT TO anon, authenticated USING (true);

-- TESTIMONIES - fix select/insert/update/delete too
DROP POLICY IF EXISTS "Anyone can insert testimonies" ON public.testimonies;
DROP POLICY IF EXISTS "Approved testimonies are public" ON public.testimonies;
DROP POLICY IF EXISTS "Allow update testimonies" ON public.testimonies;
DROP POLICY IF EXISTS "Allow delete testimonies" ON public.testimonies;

CREATE POLICY "Anyone can insert testimonies" ON public.testimonies FOR INSERT TO anon, authenticated WITH CHECK (true);
CREATE POLICY "Testimonies readable" ON public.testimonies FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Testimonies updatable" ON public.testimonies FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Testimonies deletable" ON public.testimonies FOR DELETE TO anon, authenticated USING (true);
