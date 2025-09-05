
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Eye, ArrowRight } from 'lucide-react';

const portfolioItems = [
  {
    title: "E-commerce Revolution",
    category: "Web Design",
    image: "from-purple-400 to-pink-400",
    description: "Complete redesign of an e-commerce platform resulting in 150% increase in conversions."
  },
  {
    title: "FinTech Mobile App",
    category: "Mobile Design",
    image: "from-blue-400 to-cyan-400",
    description: "User-friendly mobile banking app with biometric authentication and smart insights."
  },
  {
    title: "Creative Agency Rebrand",
    category: "Brand Identity",
    image: "from-green-400 to-teal-400",
    description: "Complete brand overhaul including logo, website, and marketing materials."
  },
  {
    title: "SaaS Dashboard",
    category: "UI/UX Design",
    image: "from-yellow-400 to-orange-400",
    description: "Intuitive dashboard design for a project management platform with advanced analytics."
  },
  {
    title: "Food Delivery App",
    category: "Mobile Design",
    image: "from-pink-400 to-rose-400",
    description: "Delightful food ordering experience with real-time tracking and personalization."
  },
  {
    title: "Wellness Platform",
    category: "Web Design",
    image: "from-indigo-400 to-purple-400",
    description: "Holistic wellness platform combining meditation, fitness, and nutrition tracking."
  }
];

const Portfolio = () => {
  return (
    <section className="py-24 bg-gradient-to-br from-slate-50 to-purple-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            Featured
            <span className="block bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Portfolio
            </span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Discover some of our latest projects that showcase our creativity and expertise across various industries.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {portfolioItems.map((item, index) => (
            <Card 
              key={index} 
              className="border-0 shadow-xl hover:shadow-2xl transition-all duration-500 group overflow-hidden bg-white"
            >
              <div className={`h-48 bg-gradient-to-br ${item.image} relative overflow-hidden`}>
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <Button size="sm" className="bg-white/90 text-slate-900 hover:bg-white">
                    <Eye className="h-4 w-4 mr-2" />
                    View Project
                  </Button>
                </div>
                <div className="absolute top-4 left-4">
                  <Badge className="bg-white/90 text-slate-900 hover:bg-white">
                    {item.category}
                  </Badge>
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-purple-600 transition-colors">
                  {item.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {item.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button size="lg" className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-4 rounded-full shadow-xl transform hover:scale-105 transition-all duration-300">
            View All Projects
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
