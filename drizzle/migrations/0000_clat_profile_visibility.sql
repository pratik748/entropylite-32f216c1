CREATE TABLE public.site_page_visibility (
  page_key text PRIMARY KEY,
  is_visible boolean NOT NULL DEFAULT true,
  updated_at timestamptz NOT NULL DEFAULT now(),
  updated_by uuid
);
GRANT SELECT ON public.site_page_visibility TO anon, authenticated;
GRANT UPDATE ON public.site_page_visibility TO authenticated;
GRANT ALL ON public.site_page_visibility TO service_role;
ALTER TABLE public.site_page_visibility ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public can read CLAT page visibility"
  ON public.site_page_visibility FOR SELECT TO anon, authenticated
  USING (page_key = 'clat-air-63');
CREATE POLICY "Admins can update CLAT page visibility"
  ON public.site_page_visibility FOR UPDATE TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());
INSERT INTO public.site_page_visibility (page_key, is_visible)
VALUES ('clat-air-63', true);