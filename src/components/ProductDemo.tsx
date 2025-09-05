
import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent } from '@/components/ui/card';

const ProductDemo = () => {
  const [activeTab, setActiveTab] = useState('analytics');

  const demoSections = [
    {
      id: 'analytics',
      title: 'Analytics',
      description: 'Comprehensive data visualization and reporting',
      features: ['Real-time metrics', 'Custom dashboards', 'Export capabilities']
    },
    {
      id: 'automation',
      title: 'Automation',
      description: 'Streamline workflows with intelligent automation',
      features: ['Smart triggers', 'Multi-step workflows', 'Integration hub']
    },
    {
      id: 'collaboration',
      title: 'Collaboration',
      description: 'Work together seamlessly across teams',
      features: ['Team workspaces', 'Real-time chat', 'Project management']
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            See it in
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"> action</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore our platform's key features through interactive demos and see how they can transform your business.
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-12 h-auto p-2 bg-gray-100 rounded-2xl">
              {demoSections.map((section) => (
                <TabsTrigger 
                  key={section.id}
                  value={section.id}
                  className="data-[state=active]:bg-white data-[state=active]:shadow-md rounded-xl py-4 px-6 text-lg font-semibold transition-all duration-300"
                >
                  {section.title}
                </TabsTrigger>
              ))}
            </TabsList>

            {demoSections.map((section) => (
              <TabsContent key={section.id} value={section.id} className="mt-0">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                  <div>
                    <h3 className="text-3xl font-bold text-gray-900 mb-4">
                      {section.title}
                    </h3>
                    <p className="text-xl text-gray-600 mb-8">
                      {section.description}
                    </p>
                    <ul className="space-y-4">
                      {section.features.map((feature, index) => (
                        <li key={index} className="flex items-center text-lg text-gray-700">
                          <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mr-4"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <Card className="shadow-2xl border-0">
                    <CardContent className="p-0">
                      <div className="aspect-video bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-tr from-transparent to-white/20"></div>
                        <div className="absolute top-4 left-4 flex space-x-2">
                          <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                          <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                          <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                        </div>
                        <div className="absolute inset-8 bg-white/20 rounded-lg flex items-center justify-center">
                          <div className="text-white text-2xl font-bold">{section.title} Demo</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </div>
    </section>
  );
};

export default ProductDemo;
