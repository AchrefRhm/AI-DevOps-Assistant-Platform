import { useEffect, useState } from 'react';
import { Cpu, Zap, CheckCircle } from 'lucide-react';

interface AIGenerationProps {
  projectName: string;
  onComplete: () => void;
}

export default function AIGeneration({ projectName, onComplete }: AIGenerationProps) {
  const [step, setStep] = useState(0);

  const steps = [
    { icon: Cpu, text: 'Analyzing your application requirements...', duration: 2000 },
    { icon: Zap, text: 'Generating optimized Dockerfile...', duration: 2500 },
    { icon: Zap, text: 'Creating Kubernetes manifests...', duration: 2000 },
    { icon: CheckCircle, text: 'Running security and optimization checks...', duration: 2000 },
  ];

  useEffect(() => {
    if (step < steps.length) {
      const timer = setTimeout(() => {
        setStep(step + 1);
      }, steps[step].duration);
      return () => clearTimeout(timer);
    } else {
      setTimeout(onComplete, 1000);
    }
  }, [step]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center px-6">
      <div className="max-w-2xl w-full">
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-12 border border-white/10 shadow-2xl">
          <div className="text-center mb-12">
            <div className="relative inline-block mb-6">
              <div className="absolute inset-0 bg-blue-500 rounded-full blur-2xl opacity-50 animate-pulse"></div>
              <div className="relative bg-gradient-to-br from-blue-500 to-cyan-500 w-24 h-24 rounded-full flex items-center justify-center">
                <Cpu className="w-12 h-12 text-white animate-spin" style={{ animationDuration: '3s' }} />
              </div>
            </div>
            <h2 className="text-3xl font-bold text-white mb-3">AI is Working Its Magic</h2>
            <p className="text-gray-400">Generating configurations for <span className="text-blue-400 font-semibold">{projectName}</span></p>
          </div>

          <div className="space-y-4">
            {steps.map((s, index) => {
              const Icon = s.icon;
              const isComplete = index < step;
              const isCurrent = index === step;

              return (
                <div
                  key={index}
                  className={`flex items-center gap-4 p-4 rounded-xl transition-all duration-500 ${
                    isComplete
                      ? 'bg-green-500/10 border-green-500/30 border'
                      : isCurrent
                      ? 'bg-blue-500/10 border-blue-500/30 border scale-105'
                      : 'bg-white/5 border-white/10 border opacity-50'
                  }`}
                >
                  <div
                    className={`w-12 h-12 rounded-lg flex items-center justify-center transition-all ${
                      isComplete
                        ? 'bg-green-500'
                        : isCurrent
                        ? 'bg-blue-500 animate-pulse'
                        : 'bg-gray-700'
                    }`}
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className={`font-medium ${isComplete || isCurrent ? 'text-white' : 'text-gray-500'}`}>
                      {s.text}
                    </p>
                  </div>
                  {isComplete && (
                    <CheckCircle className="w-6 h-6 text-green-400 animate-bounce" style={{ animationIterationCount: 1 }} />
                  )}
                  {isCurrent && (
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                      <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                      <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-8">
            <div className="bg-white/5 rounded-full h-2 overflow-hidden">
              <div
                className="bg-gradient-to-r from-blue-500 to-cyan-500 h-full transition-all duration-500 rounded-full"
                style={{ width: `${(step / steps.length) * 100}%` }}
              ></div>
            </div>
            <p className="text-center text-gray-400 text-sm mt-3">
              {Math.round((step / steps.length) * 100)}% complete
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}