-- Dá permissão de administrador ao seu usuário
INSERT INTO public.user_roles (user_id, role)
SELECT id, 'admin' FROM auth.users WHERE lower(email) = 'andrelaurianogarcia@gmail.com'
ON CONFLICT DO NOTHING;

-- Conferência: deve aparecer 1 linha com seu e-mail e "admin"
SELECT u.email, r.role FROM public.user_roles r JOIN auth.users u ON u.id = r.user_id;