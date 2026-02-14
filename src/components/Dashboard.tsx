import { useState, useEffect } from 'react';
import {
  Activity,
  CheckCircle,
  XCircle,
  Clock,
  TrendingUp,
  Shield,
  DollarSign,
  AlertTriangle,
  ChevronRight,
  Loader
} from 'lucide-react';
import { supabase, Project, Deployment, Optimization } from '../lib/supabase';
import CodeEditor from './CodeEditor';

interface DashboardProps {
  project: Project;
  dockerfile: string;
  k8sManifests: { type: string; content: string }[];
  onBack: () => void;
}

export default function Dashboard({ project, dockerfile, k8sManifests, onBack }: DashboardProps) {
  const [deployments, setDeployments] = useState<Deployment[]>([]);
  const [optimizations, setOptimizations] = useState<Optimization[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'dockerfile' | 'kubernetes'>('dockerfile');

  useEffect(() => {
    loadDashboardData();
  }, [project.id]);

  const loadDashboardData = async () => {
    try {
      const [deploymentsRes, optimizationsRes] = await Promise.all([
        supabase.from('deployments').select('*').eq('project_id', project.id).order('deployed_at', { ascending: false }),
        supabase.from('optimizations').select('*').eq('project_id', project.id).order('created_at', { ascending: false })
      ]);

      if (deploymentsRes.data) setDeployments(deploymentsRes.data);
      if (optimizationsRes.data) setOptimizations(optimizationsRes.data);
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success':
        return <CheckCircle className="w-5 h-5 text-green-400" />;
      case 'failed':
        return <XCircle className="w-5 h-5 text-red-400" />;
      case 'running':
        return <Loader className="w-5 h-5 text-blue-400 animate-spin" />;
      default:
        return <Clock className="w-5 h-5 text-yellow-400" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical':
        return 'text-red-400 bg-red-500/10 border-red-500/30';
      case 'high':
        return 'text-orange-400 bg-orange-500/10 border-orange-500/30';
      case 'medium':
        return 'text-yellow-400 bg-yellow-500/10 border-yellow-500/30';
      default:
        return 'text-blue-400 bg-blue-500/10 border-blue-500/30';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'performance':
        return <TrendingUp className="w-5 h-5" />;
      case 'security':
        return <Shield className="w-5 h-5" />;
      case 'cost':
        return <DollarSign className="w-5 h-5" />;
      default:
        return <Activity className="w-5 h-5" />;
    }
  };

  const stats = {
    totalDeployments: deployments.length,
    successfulDeployments: deployments.filter(d => d.status === 'success').length,
    failedDeployments: deployments.filter(d => d.status === 'failed').length,
    criticalOptimizations: optimizations.filter(o => o.priority === 'critical' && !o.applied).length,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 py-8 px-6">
      <div className="max-w-7xl mx-auto">
        <button
          onClick={onBack}
          className="text-gray-400 hover:text-white mb-6 flex items-center gap-2 transition-colors"
        >
          <span>←</span> Back to Projects
        </button>

        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">{project.name}</h1>
          <p className="text-gray-400">{project.description}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-white/10">
            <div className="flex items-center justify-between mb-2">
              <Activity className="w-8 h-8 text-blue-400" />
              <span className="text-3xl font-bold text-white">{stats.totalDeployments}</span>
            </div>
            <p className="text-gray-400">Total Deployments</p>
          </div>

          <div className="bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-white/10">
            <div className="flex items-center justify-between mb-2">
              <CheckCircle className="w-8 h-8 text-green-400" />
              <span className="text-3xl font-bold text-white">{stats.successfulDeployments}</span>
            </div>
            <p className="text-gray-400">Successful</p>
          </div>

          <div className="bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-white/10">
            <div className="flex items-center justify-between mb-2">
              <XCircle className="w-8 h-8 text-red-400" />
              <span className="text-3xl font-bold text-white">{stats.failedDeployments}</span>
            </div>
            <p className="text-gray-400">Failed</p>
          </div>

          <div className="bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-white/10">
            <div className="flex items-center justify-between mb-2">
              <AlertTriangle className="w-8 h-8 text-orange-400" />
              <span className="text-3xl font-bold text-white">{stats.criticalOptimizations}</span>
            </div>
            <p className="text-gray-400">Critical Issues</p>
          </div>
        </div>

        <div className="mb-8">
          <div className="flex gap-4 mb-6 border-b border-white/10">
            <button
              onClick={() => setActiveTab('dockerfile')}
              className={`px-6 py-3 font-semibold transition-colors ${
                activeTab === 'dockerfile'
                  ? 'text-blue-400 border-b-2 border-blue-400'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Dockerfile
            </button>
            <button
              onClick={() => setActiveTab('kubernetes')}
              className={`px-6 py-3 font-semibold transition-colors ${
                activeTab === 'kubernetes'
                  ? 'text-blue-400 border-b-2 border-blue-400'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Kubernetes Manifests ({k8sManifests.length})
            </button>
          </div>

          {activeTab === 'dockerfile' && (
            <CodeEditor
              title="Generated Dockerfile"
              code={dockerfile}
              language="dockerfile"
              filename="Dockerfile"
            />
          )}

          {activeTab === 'kubernetes' && (
            <div className="space-y-6">
              {k8sManifests.map((manifest, index) => (
                <CodeEditor
                  key={index}
                  title={`Kubernetes ${manifest.type}`}
                  code={manifest.content}
                  language="yaml"
                  filename={`${manifest.type.toLowerCase()}.yaml`}
                />
              ))}
            </div>
          )}
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
              <Activity className="w-6 h-6 text-blue-400" />
              Recent Deployments
            </h2>
            <div className="bg-white/5 backdrop-blur-lg rounded-xl border border-white/10 overflow-hidden">
              {loading ? (
                <div className="p-8 text-center text-gray-400">Loading...</div>
              ) : deployments.length === 0 ? (
                <div className="p-8 text-center text-gray-400">No deployments yet</div>
              ) : (
                <div className="divide-y divide-white/10">
                  {deployments.slice(0, 5).map((deployment) => (
                    <div key={deployment.id} className="p-4 hover:bg-white/5 transition-colors">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          {getStatusIcon(deployment.status)}
                          <span className="text-white font-medium capitalize">{deployment.status}</span>
                        </div>
                        <span className="text-gray-500 text-sm">{deployment.environment}</span>
                      </div>
                      <p className="text-gray-400 text-sm">
                        {new Date(deployment.deployed_at).toLocaleString()}
                      </p>
                      {deployment.error_message && (
                        <p className="text-red-400 text-sm mt-2">{deployment.error_message}</p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
              <TrendingUp className="w-6 h-6 text-cyan-400" />
              AI Optimizations
            </h2>
            <div className="bg-white/5 backdrop-blur-lg rounded-xl border border-white/10 overflow-hidden">
              {loading ? (
                <div className="p-8 text-center text-gray-400">Loading...</div>
              ) : optimizations.length === 0 ? (
                <div className="p-8 text-center text-gray-400">No optimizations available</div>
              ) : (
                <div className="divide-y divide-white/10">
                  {optimizations.map((optimization) => (
                    <div key={optimization.id} className="p-4 hover:bg-white/5 transition-colors">
                      <div className="flex items-start gap-3 mb-2">
                        <div className={`p-2 rounded-lg ${getPriorityColor(optimization.priority)}`}>
                          {getCategoryIcon(optimization.category)}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="text-white font-medium">{optimization.title}</h3>
                            <span className={`text-xs px-2 py-1 rounded-full border ${getPriorityColor(optimization.priority)}`}>
                              {optimization.priority}
                            </span>
                          </div>
                          <p className="text-gray-400 text-sm">{optimization.description}</p>
                        </div>
                        {!optimization.applied && (
                          <ChevronRight className="w-5 h-5 text-gray-500" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}