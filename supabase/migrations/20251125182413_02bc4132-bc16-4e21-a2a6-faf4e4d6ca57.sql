-- Fix search_path for functions to address security warnings
ALTER FUNCTION public.update_updated_at_column() SET search_path = public;
ALTER FUNCTION public.generate_ticket_id() SET search_path = public;