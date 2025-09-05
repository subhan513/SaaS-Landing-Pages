
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight, Database, Zap, Cloud } from 'lucide-react';

const NovaHowItWorks = () => {
  const steps = [
    {
      icon: Database,
      title: "Connect Your Infrastructure",
      description: "Seamlessly integrate with your existing cloud providers, Kubernetes clusters, and CI/CD pipelines in minutes.",
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: Zap,
      title: "AI Analyzes & Optimizes",
      description: "Our AI engine continuously monitors your workloads, predicts scaling needs, and optimizes resource allocation automatically.",
      color: "from-purple-500 to-purple-600"
    },
    {
      icon: Cloud,
      title: "Scale & Save Automatically",
      description: "Watch as NovaCloud auto-scales your infrastructure, reduces costs by up to 50%, and prevents downtime before it happens.",
      color: "from-cyan-500 to-cyan-600"
    }
  ];

  return (
    <section className="py-24 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            How It Works
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Three simple steps to transform your DevOps workflow with AI-powered automation
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {steps.map((step, index) => {
            const IconComponent = step.icon;
            return (
              <div key={index} className="relative">
                <Card className="h-full hover:shadow-xl transition-all duration-300 border-0 shadow-lg">
                  <CardContent className="p-8 text-center">
                    <div className={`w-16 h-16 bg-gradient-to-r ${step.color} rounded-xl flex items-center justify-center mx-auto mb-6 shadow-lg`}>
                      <IconComponent className="h-8 w-8 text-white" />
                    </div>
                    
                    <div className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-2 uppercase tracking-wide">
                      Step {index + 1}
                    </div>
                    
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                      {step.title}
                    </h3>
                    
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                      {step.description}
                    </p>
                  </CardContent>
                </Card>
                
                {/* Arrow between steps */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                    <ArrowRight className="h-8 w-8 text-gray-300 dark:text-gray-600" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default NovaHowItWorks;
