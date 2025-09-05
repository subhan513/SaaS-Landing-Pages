
import { Zap, Shield, Smartphone, Users, Clock, Target } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const Features = () => {
  const features = [
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Blazing fast performance with instant sync across all your devices."
    },
    {
      icon: Shield,
      title: "Secure & Private",
      description: "End-to-end encryption keeps your data safe and private."
    },
    {
      icon: Smartphone,
      title: "Cross-Platform",
      description: "Available on iOS, Android, Web, and Desktop platforms."
    },
    {
      icon: Users,
      title: "Team Collaboration",
      description: "Share tasks and projects with your team in real-time."
    },
    {
      icon: Clock,
      title: "Smart Reminders",
      description: "AI-powered reminders that learn your habits and preferences."
    },
    {
      icon: Target,
      title: "Goal Tracking",
      description: "Set and track your goals with powerful analytics and insights."
    }
  ];

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Everything you need to stay
            <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent"> productive</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Powerful features designed to help you organize your life and achieve your goals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-0 shadow-md bg-white"
            >
              <CardContent className="p-8">
                <div className="mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-blue-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <feature.icon className="h-8 w-8 text-white" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-purple-600 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
