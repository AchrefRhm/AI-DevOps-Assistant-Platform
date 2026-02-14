/*
  # AI DevOps Assistant Database Schema

  ## Overview
  Complete database schema for the AI DevOps Assistant platform that helps users
  generate Dockerfiles, Kubernetes manifests, and deployment configurations.

  ## New Tables

  ### 1. `projects`
  Stores user project information and descriptions
  - `id` (uuid, primary key) - Unique project identifier
  - `user_id` (uuid) - Reference to auth.users
  - `name` (text) - Project name
  - `description` (text) - Project description provided by user
  - `tech_stack` (jsonb) - Technologies used in the project
  - `status` (text) - Project status (draft, configured, deployed)
  - `created_at` (timestamptz) - Creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp

  ### 2. `dockerfiles`
  Stores generated Dockerfiles
  - `id` (uuid, primary key) - Unique identifier
  - `project_id` (uuid) - Reference to projects table
  - `content` (text) - Generated Dockerfile content
  - `version` (integer) - Version number for tracking changes
  - `ai_suggestions` (jsonb) - AI recommendations for improvements
  - `created_at` (timestamptz) - Generation timestamp

  ### 3. `kubernetes_manifests`
  Stores generated Kubernetes configuration files
  - `id` (uuid, primary key) - Unique identifier
  - `project_id` (uuid) - Reference to projects table
  - `manifest_type` (text) - Type (deployment, service, ingress, etc.)
  - `content` (text) - YAML manifest content
  - `version` (integer) - Version number
  - `created_at` (timestamptz) - Generation timestamp

  ### 4. `deployments`
  Tracks deployment history and status
  - `id` (uuid, primary key) - Unique identifier
  - `project_id` (uuid) - Reference to projects table
  - `status` (text) - Deployment status (pending, running, success, failed)
  - `environment` (text) - Target environment (dev, staging, production)
  - `error_message` (text) - Error details if deployment failed
  - `logs` (text) - Deployment logs
  - `deployed_at` (timestamptz) - Deployment timestamp
  - `completed_at` (timestamptz) - Completion timestamp

  ### 5. `optimizations`
  AI-generated optimization suggestions
  - `id` (uuid, primary key) - Unique identifier
  - `project_id` (uuid) - Reference to projects table
  - `category` (text) - Optimization category (performance, security, cost)
  - `title` (text) - Suggestion title
  - `description` (text) - Detailed recommendation
  - `priority` (text) - Priority level (low, medium, high, critical)
  - `applied` (boolean) - Whether suggestion was applied
  - `created_at` (timestamptz) - Creation timestamp

  ## Security
  - Enable RLS on all tables
  - Users can only access their own projects and related data
  - Authenticated access required for all operations
*/

-- Create projects table
CREATE TABLE IF NOT EXISTS projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  name text NOT NULL,
  description text NOT NULL,
  tech_stack jsonb DEFAULT '[]'::jsonb,
  status text DEFAULT 'draft',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create dockerfiles table
CREATE TABLE IF NOT EXISTS dockerfiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid REFERENCES projects(id) ON DELETE CASCADE NOT NULL,
  content text NOT NULL,
  version integer DEFAULT 1,
  ai_suggestions jsonb DEFAULT '[]'::jsonb,
  created_at timestamptz DEFAULT now()
);

-- Create kubernetes_manifests table
CREATE TABLE IF NOT EXISTS kubernetes_manifests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid REFERENCES projects(id) ON DELETE CASCADE NOT NULL,
  manifest_type text NOT NULL,
  content text NOT NULL,
  version integer DEFAULT 1,
  created_at timestamptz DEFAULT now()
);

-- Create deployments table
CREATE TABLE IF NOT EXISTS deployments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid REFERENCES projects(id) ON DELETE CASCADE NOT NULL,
  status text DEFAULT 'pending',
  environment text DEFAULT 'dev',
  error_message text DEFAULT '',
  logs text DEFAULT '',
  deployed_at timestamptz DEFAULT now(),
  completed_at timestamptz
);

-- Create optimizations table
CREATE TABLE IF NOT EXISTS optimizations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid REFERENCES projects(id) ON DELETE CASCADE NOT NULL,
  category text NOT NULL,
  title text NOT NULL,
  description text NOT NULL,
  priority text DEFAULT 'medium',
  applied boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE dockerfiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE kubernetes_manifests ENABLE ROW LEVEL SECURITY;
ALTER TABLE deployments ENABLE ROW LEVEL SECURITY;
ALTER TABLE optimizations ENABLE ROW LEVEL SECURITY;

-- RLS Policies for projects table
CREATE POLICY "Users can view own projects"
  ON projects FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own projects"
  ON projects FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own projects"
  ON projects FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own projects"
  ON projects FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- RLS Policies for dockerfiles table
CREATE POLICY "Users can view own dockerfiles"
  ON dockerfiles FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM projects
      WHERE projects.id = dockerfiles.project_id
      AND projects.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can create own dockerfiles"
  ON dockerfiles FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM projects
      WHERE projects.id = dockerfiles.project_id
      AND projects.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can update own dockerfiles"
  ON dockerfiles FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM projects
      WHERE projects.id = dockerfiles.project_id
      AND projects.user_id = auth.uid()
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM projects
      WHERE projects.id = dockerfiles.project_id
      AND projects.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can delete own dockerfiles"
  ON dockerfiles FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM projects
      WHERE projects.id = dockerfiles.project_id
      AND projects.user_id = auth.uid()
    )
  );

-- RLS Policies for kubernetes_manifests table
CREATE POLICY "Users can view own manifests"
  ON kubernetes_manifests FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM projects
      WHERE projects.id = kubernetes_manifests.project_id
      AND projects.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can create own manifests"
  ON kubernetes_manifests FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM projects
      WHERE projects.id = kubernetes_manifests.project_id
      AND projects.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can update own manifests"
  ON kubernetes_manifests FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM projects
      WHERE projects.id = kubernetes_manifests.project_id
      AND projects.user_id = auth.uid()
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM projects
      WHERE projects.id = kubernetes_manifests.project_id
      AND projects.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can delete own manifests"
  ON kubernetes_manifests FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM projects
      WHERE projects.id = kubernetes_manifests.project_id
      AND projects.user_id = auth.uid()
    )
  );

-- RLS Policies for deployments table
CREATE POLICY "Users can view own deployments"
  ON deployments FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM projects
      WHERE projects.id = deployments.project_id
      AND projects.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can create own deployments"
  ON deployments FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM projects
      WHERE projects.id = deployments.project_id
      AND projects.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can update own deployments"
  ON deployments FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM projects
      WHERE projects.id = deployments.project_id
      AND projects.user_id = auth.uid()
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM projects
      WHERE projects.id = deployments.project_id
      AND projects.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can delete own deployments"
  ON deployments FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM projects
      WHERE projects.id = deployments.project_id
      AND projects.user_id = auth.uid()
    )
  );

-- RLS Policies for optimizations table
CREATE POLICY "Users can view own optimizations"
  ON optimizations FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM projects
      WHERE projects.id = optimizations.project_id
      AND projects.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can create own optimizations"
  ON optimizations FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM projects
      WHERE projects.id = optimizations.project_id
      AND projects.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can update own optimizations"
  ON optimizations FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM projects
      WHERE projects.id = optimizations.project_id
      AND projects.user_id = auth.uid()
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM projects
      WHERE projects.id = optimizations.project_id
      AND projects.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can delete own optimizations"
  ON optimizations FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM projects
      WHERE projects.id = optimizations.project_id
      AND projects.user_id = auth.uid()
    )
  );

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_projects_user_id ON projects(user_id);
CREATE INDEX IF NOT EXISTS idx_dockerfiles_project_id ON dockerfiles(project_id);
CREATE INDEX IF NOT EXISTS idx_kubernetes_manifests_project_id ON kubernetes_manifests(project_id);
CREATE INDEX IF NOT EXISTS idx_deployments_project_id ON deployments(project_id);
CREATE INDEX IF NOT EXISTS idx_optimizations_project_id ON optimizations(project_id);