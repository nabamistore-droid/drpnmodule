-- Create projects table
CREATE TABLE IF NOT EXISTS public.projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  logo_url TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Create divisions table
CREATE TABLE IF NOT EXISTS public.divisions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  logo_url TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Create modules table
CREATE TABLE IF NOT EXISTS public.modules (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  division_id UUID NOT NULL REFERENCES public.divisions(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Create resources table (files uploaded for modules)
CREATE TABLE IF NOT EXISTS public.resources (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  module_id UUID NOT NULL REFERENCES public.modules(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  file_url TEXT NOT NULL,
  file_type TEXT,
  file_size INT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_divisions_project_id ON public.divisions(project_id);
CREATE INDEX IF NOT EXISTS idx_modules_division_id ON public.modules(division_id);
CREATE INDEX IF NOT EXISTS idx_resources_module_id ON public.resources(module_id);

-- Enable RLS (Row Level Security)
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.divisions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.modules ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.resources ENABLE ROW LEVEL SECURITY;

-- RLS Policies - Allow everyone to read (public content)
CREATE POLICY "projects_select_public" ON public.projects FOR SELECT USING (true);
CREATE POLICY "divisions_select_public" ON public.divisions FOR SELECT USING (true);
CREATE POLICY "modules_select_public" ON public.modules FOR SELECT USING (true);
CREATE POLICY "resources_select_public" ON public.resources FOR SELECT USING (true);

-- For now, allow unauthenticated inserts/updates/deletes for demo
-- In production, you should add proper admin authentication
CREATE POLICY "projects_all_admin" ON public.projects FOR ALL USING (true);
CREATE POLICY "divisions_all_admin" ON public.divisions FOR ALL USING (true);
CREATE POLICY "modules_all_admin" ON public.modules FOR ALL USING (true);
CREATE POLICY "resources_all_admin" ON public.resources FOR ALL USING (true);
