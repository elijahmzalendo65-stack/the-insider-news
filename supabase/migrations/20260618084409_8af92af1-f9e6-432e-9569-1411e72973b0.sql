CREATE POLICY "Admin can upload article images" ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'article-images' AND public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admin can update article images" ON storage.objects
  FOR UPDATE TO authenticated
  USING (bucket_id = 'article-images' AND public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admin can delete article images" ON storage.objects
  FOR DELETE TO authenticated
  USING (bucket_id = 'article-images' AND public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Anyone can read article images" ON storage.objects
  FOR SELECT TO anon, authenticated
  USING (bucket_id = 'article-images');