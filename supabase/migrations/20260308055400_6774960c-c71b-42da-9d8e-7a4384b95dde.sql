CREATE POLICY "Allow update testimonies" ON public.testimonies FOR UPDATE USING (true) WITH CHECK (true);
CREATE POLICY "Allow delete testimonies" ON public.testimonies FOR DELETE USING (true);
ALTER POLICY "Approved testimonies are public" ON public.testimonies USING (true);