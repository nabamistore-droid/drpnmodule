// Database types for type safety
export interface Project {
  id: string
  name: string
  description: string | null
  logo_url: string | null
  created_at: string
  updated_at: string
}

export interface Division {
  id: string
  project_id: string
  name: string
  description: string | null
  logo_url: string | null
  created_at: string
  updated_at: string
}

export interface Module {
  id: string
  division_id: string
  name: string
  description: string | null
  created_at: string
  updated_at: string
}

export interface Resource {
  id: string
  module_id: string
  name: string
  file_url: string
  file_type: string | null
  file_size: number | null
  created_at: string
  updated_at: string
}
