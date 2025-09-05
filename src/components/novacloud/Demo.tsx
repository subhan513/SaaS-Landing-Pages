
import { Card } from '@/components/ui/card';
import { Cloud, Database, Zap } from 'lucide-react';

const NovaDemo = () => {
  return (
    <section className="py-24 bg-gray-50 dark:bg-gray-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            See NovaCloud in Action
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Watch how our AI transforms your DevOps workflow from chaos to orchestrated perfection
          </p>
        </div>

        {/* Demo Placeholder */}
        <div className="relative max-w-6xl mx-auto">
          <Card className="p-8 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-900 border-0 shadow-2xl">
            <div className="aspect-video bg-gray-900 dark:bg-gray-800 rounded-xl flex items-center justify-center relative overflow-hidden">
              {/* Animated Background */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20 animate-pulse"></div>
              
              {/* Demo Content Placeholder */}
              <div className="relative z-10 text-center">
                <div className="flex justify-center gap-4 mb-6">
                  <div className="w-16 h-16 bg-blue-600 rounded-xl flex items-center justify-center animate-bounce">
                    <Cloud className="h-8 w-8 text-white" />
                  </div>
                  <div className="w-16 h-16 bg-purple-600 rounded-xl flex items-center justify-center animate-bounce delay-200">
                    <Database className="h-8 w-8 text-white" />
                  </div>
                  <div className="w-16 h-16 bg-cyan-600 rounded-xl flex items-center justify-center animate-bounce delay-400">
                    <Zap className="h-8 w-8 text-white" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Interactive Demo</h3>
                <p className="text-gray-300 mb-6">Real-time infrastructure optimization in progress</p>
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 max-w-md mx-auto">
                  <div className="text-green-400 text-sm font-mono mb-2">$ novacloud deploy --optimize</div>
                  <div className="text-blue-400 text-sm font-mono mb-2">✓ AI analyzing workload patterns...</div>
                  <div className="text-yellow-400 text-sm font-mono mb-2">⚡ Auto-scaling resources...</div>
                  <div className="text-green-400 text-sm font-mono">✓ Deployment optimized: 67% cost saved</div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default NovaDemo;
