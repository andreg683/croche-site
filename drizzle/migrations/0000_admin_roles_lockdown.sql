DO $$ BEGIN CREATE TYPE public.app_role AS ENUM ('admin','moderator','user'); EXCEPTION WHEN duplicate_object THEN NULL; END $$;

CREATE TABLE IF NOT EXISTS public.user_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  role public.app_role NOT NULL,
  UNIQUE (user_id, role)
);
GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
CREATE POLICY user_roles_own_read ON public.user_roles FOR SELECT TO authenticated USING (user_id = auth.uid());

CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role public.app_role)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role)
$$;
REVOKE EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) TO authenticated, service_role;

INSERT INTO public.user_roles (user_id, role)
SELECT id, 'admin' FROM auth.users WHERE lower(email) = 'andrelaurianogarcia@gmail.com'
ON CONFLICT DO NOTHING;

DROP POLICY IF EXISTS content_blocks_admin_delete ON public.content_blocks;
DROP POLICY IF EXISTS content_blocks_admin_insert ON public.content_blocks;
DROP POLICY IF EXISTS content_blocks_admin_update ON public.content_blocks;
CREATE POLICY content_blocks_admin_insert ON public.content_blocks FOR INSERT TO authenticated WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE POLICY content_blocks_admin_update ON public.content_blocks FOR UPDATE TO authenticated USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE POLICY content_blocks_admin_delete ON public.content_blocks FOR DELETE TO authenticated USING (public.has_role(auth.uid(), 'admin'));

DROP POLICY IF EXISTS page_events_anon_insert ON public.page_events;
DROP POLICY IF EXISTS page_events_auth_select ON public.page_events;
CREATE POLICY page_events_anon_insert ON public.page_events FOR INSERT TO anon, authenticated WITH CHECK (
  event_type IN ('pageview','initiate_checkout')
  AND coalesce(length(utm_source),0) <= 255 AND coalesce(length(utm_medium),0) <= 255
  AND coalesce(length(utm_campaign),0) <= 255 AND coalesce(length(utm_content),0) <= 255
  AND coalesce(length(utm_term),0) <= 255
);
CREATE POLICY page_events_admin_select ON public.page_events FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));

DROP POLICY IF EXISTS vivendo_ovos_images_auth_insert ON storage.objects;
DROP POLICY IF EXISTS vivendo_ovos_images_auth_update ON storage.objects;
DROP POLICY IF EXISTS vivendo_ovos_images_auth_delete ON storage.objects;
CREATE POLICY vivendo_ovos_images_admin_insert ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id = 'vivendo-ovos-images' AND public.has_role(auth.uid(), 'admin'));
CREATE POLICY vivendo_ovos_images_admin_update ON storage.objects FOR UPDATE TO authenticated USING (bucket_id = 'vivendo-ovos-images' AND public.has_role(auth.uid(), 'admin')) WITH CHECK (bucket_id = 'vivendo-ovos-images' AND public.has_role(auth.uid(), 'admin'));
CREATE POLICY vivendo_ovos_images_admin_delete ON storage.objects FOR DELETE TO authenticated USING (bucket_id = 'vivendo-ovos-images' AND public.has_role(auth.uid(), 'admin'));