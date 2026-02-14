import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Project {
  id: string;
  user_id: string;
  name: string;
  description: string;
  tech_stack: string[];
  status: 'draft' | 'configured' | 'deployed';
  created_at: string;
  updated_at: string;
}

export interface Dockerfile {
  id: string;
  project_id: string;
  content: string;
  version: number;
  ai_suggestions: any[];
  created_at: string;
}

export interface KubernetesManifest {
  id: string;
  project_id: string;
  manifest_type: string;
  content: string;
  version: number;
  created_at: string;
}

export interface Deployment {
  id: string;
  project_id: string;
  status: 'pending' | 'running' | 'success' | 'failed';
  environment: 'dev' | 'staging' | 'production';
  error_message: string;
  logs: string;
  deployed_at: string;
  completed_at?: string;
}

export interface Optimization {
  id: string;
  project_id: string;
  category: 'performance' | 'security' | 'cost';
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  applied: boolean;
  created_at: string;
}