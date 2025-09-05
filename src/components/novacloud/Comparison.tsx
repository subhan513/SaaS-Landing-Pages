
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check, X } from 'lucide-react';

const NovaComparison = () => {
  const competitors = [
    {
      name: "NovaCloud",
      isUs: true,
      features: {
        "AI-Powered Scaling": true,
        "Predictive Analytics": true,
        "One-Click K8s Optimization": true,
        "Cost Visualization": true,
        "24/7 Support": true,
        "Enterprise Security": true,
        "Setup Time": "5 minutes",
        "Cost Savings": "Up to 50%"
      }
    },
    {
      name: "AWS Auto Scaling",
      isUs: false,
      features: {
        "AI-Powered Scaling": false,
        "Predictive Analytics": false,
        "One-Click K8s Optimization": false,
        "Cost Visualization": true,
        "24/7 Support": true,
        "Enterprise Security": true,
        "Setup Time": "2-3 hours",
        "Cost Savings": "Up to 20%"
      }
    },
    {
      name: "Datadog",
      isUs: false,
      features: {
        "AI-Powered Scaling": false,
        "Predictive Analytics": true,
        "One-Click K8s Optimization": false,
        "Cost Visualization": false,
        "24/7 Support": true,
        "Enterprise Security": true,
        "Setup Time": "1-2 hours",
        "Cost Savings": "Up to 15%"
      }
    }
  ];

  return (
    <section className="py-24 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Why Choose NovaCloud?
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            See how NovaCloud compares to traditional DevOps tools and cloud platforms
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {competitors.map((competitor, index) => (
            <Card 
              key={index} 
              className={`relative overflow-hidden transition-all duration-300 ${
                competitor.isUs 
                  ? 'border-2 border-blue-500 shadow-2xl scale-105 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20' 
                  : 'border shadow-lg hover:shadow-xl'
              }`}
            >
              {competitor.isUs && (
                <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-center py-2 text-sm font-semibold">
                  Recommended
                </div>
              )}
              
              <CardHeader className={competitor.isUs ? 'pt-12' : ''}>
                <CardTitle className="text-2xl font-bold text-center">
                  {competitor.name}
                  {competitor.isUs && (
                    <Badge className="ml-2 bg-gradient-to-r from-blue-600 to-purple-600">
                      AI-Powered
                    </Badge>
                  )}
                </CardTitle>
              </CardHeader>
              
              <CardContent className="space-y-4">
                {Object.entries(competitor.features).map(([feature, value]) => (
                  <div key={feature} className="flex items-center justify-between">
                    <span className="text-gray-700 dark:text-gray-300 font-medium">{feature}</span>
                    {typeof value === 'boolean' ? (
                      value ? (
                        <Check className="h-5 w-5 text-green-500" />
                      ) : (
                        <X className="h-5 w-5 text-red-500" />
                      )
                    ) : (
                      <span className={`text-sm font-semibold ${
                        competitor.isUs ? 'text-blue-600 dark:text-blue-400' : 'text-gray-600 dark:text-gray-400'
                      }`}>
                        {value}
                      </span>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NovaComparison;
