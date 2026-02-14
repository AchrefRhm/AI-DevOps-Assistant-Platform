import { useState, useEffect } from 'react';
import { supabase, Project } from './lib/supabase';
import Hero from './components/Hero';
import ProjectForm, { ProjectFormData } from './components/ProjectForm';
import AIGeneration from './components/AIGeneration';
import Dashboard from './components/Dashboard';
import LoadingSpinner from './components/LoadingSpinner';

type AppState = 'hero' | 'form' | 'generating' | 'dashboard';

function App() {
  const [state, setState] = useState<AppState>('hero');
  const [currentProject, setCurrentProject] = useState<Project | null>(null);
  const [generatedData, setGeneratedData] = useState<{
    dockerfile: string;
    k8sManifests: { type: string; content: string }[];
  } | null>(null);
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkUser();
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });
    return () => subscription.unsubscribe();
  }, []);

  const checkUser = async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      setUser(session?.user ?? null);
    } catch (error) {
      console.error('Error checking user:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleGetStarted = async () => {
    if (!user) {
      const email = prompt('Enter your email to continue (demo mode):');
      if (!email) return;

      const password = Math.random().toString(36).slice(-8) + 'A1!';

      try {
        const { error } = await supabase.auth.signUp({
          email,
          password,
        });

        if (error) {
          const { error: signInError } = await supabase.auth.signInWithPassword({
            email,
            password: prompt('Enter your password:') || '',
          });

          if (signInError) {
            alert('Authentication failed. Please try again.');
            return;
          }
        }

        const { data: { session } } = await supabase.auth.getSession();
        setUser(session?.user ?? null);
      } catch (error) {
        console.error('Auth error:', error);
        alert('Authentication failed. Please try again.');
        return;
      }
    }

    setState('form');
  };

  const handleFormSubmit = async (formData: ProjectFormData) => {
    if (!user) return;

    try {
      const { data: project, error } = await supabase
        .from('projects')
        .insert({
          user_id: user.id,
          name: formData.name,
          description: formData.description,
          tech_stack: formData.tech_stack,
          status: 'draft',
        })
        .select()
        .single();

      if (error) throw error;

      setCurrentProject(project);
      setState('generating');
    } catch (error) {
      console.error('Error creating project:', error);
      alert('Failed to create project. Please try again.');
    }
  };

  const handleGenerationComplete = async () => {
    if (!currentProject) return;

    try {
      const apiUrl = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/generate-configs`;

      const headers = {
        'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
        'Content-Type': 'application/json',
      };

      const response = await fetch(apiUrl, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          name: currentProject.name,
          description: currentProject.description,
          tech_stack: currentProject.tech_stack,
        }),
      });

      const result = await response.json();

      if (!result.success) {
        throw new Error(result.error || 'Failed to generate configurations');
      }

      await supabase
        .from('dockerfiles')
        .insert({
          project_id: currentProject.id,
          content: result.dockerfile,
          version: 1,
          ai_suggestions: [],
        })
        .select()
        .single();

      for (const manifest of result.k8sManifests) {
        await supabase
          .from('kubernetes_manifests')
          .insert({
            project_id: currentProject.id,
            manifest_type: manifest.type,
            content: manifest.content,
            version: 1,
          });
      }

      for (const opt of result.optimizations) {
        await supabase
          .from('optimizations')
          .insert({
            project_id: currentProject.id,
            category: opt.category,
            title: opt.title,
            description: opt.description,
            priority: opt.priority,
            applied: false,
          });
      }

      await supabase
        .from('deployments')
        .insert({
          project_id: currentProject.id,
          status: 'success',
          environment: 'dev',
          logs: 'Configuration generated successfully',
        });

      setGeneratedData({
        dockerfile: result.dockerfile,
        k8sManifests: result.k8sManifests,
      });

      setState('dashboard');
    } catch (error) {
      console.error('Error generating configurations:', error);
      alert('Failed to generate configurations. Please try again.');
      setState('form');
    }
  };

  const handleBack = () => {
    setState('hero');
    setCurrentProject(null);
    setGeneratedData(null);
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <>
      {state === 'hero' && <Hero onGetStarted={handleGetStarted} />}
      {state === 'form' && (
        <ProjectForm onSubmit={handleFormSubmit} onBack={() => setState('hero')} />
      )}
      {state === 'generating' && currentProject && (
        <AIGeneration
          projectName={currentProject.name}
          onComplete={handleGenerationComplete}
        />
      )}
      {state === 'dashboard' && currentProject && generatedData && (
        <Dashboard
          project={currentProject}
          dockerfile={generatedData.dockerfile}
          k8sManifests={generatedData.k8sManifests}
          onBack={handleBack}
        />
      )}
    </>
  );
}

export default App;
