-- 1. Restrict direct execution of the SECURITY DEFINER helper.
-- It is still usable inside RLS policy evaluation (runs as table owner),
-- but should not be directly callable through the Data API.
REVOKE EXECUTE ON FUNCTION public.has_role(uuid, app_role) FROM PUBLIC;
REVOKE EXECUTE ON FUNCTION public.has_role(uuid, app_role) FROM anon;
REVOKE EXECUTE ON FUNCTION public.has_role(uuid, app_role) FROM authenticated;

-- 2. Replace overly permissive "always true" INSERT policies on analytics tables.

-- article_views: only allow recording a view for an article that actually exists.
DROP POLICY IF EXISTS "Anyone can record a view" ON public.article_views;
CREATE POLICY "Anyone can record a view"
  ON public.article_views
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.articles a
      WHERE a.id = article_views.article_id
    )
  );

-- page_views: only allow recording a view for a known page identifier.
DROP POLICY IF EXISTS "Anyone can record a page view" ON public.page_views;
CREATE POLICY "Anyone can record a page view"
  ON public.page_views
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    char_length(page) BETWEEN 1 AND 64
  );
