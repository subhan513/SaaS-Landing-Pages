
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import ProductDemo from '@/components/ProductDemo';
import Testimonials from '@/components/Testimonials';
import Stats from '@/components/Stats';
import Pricing from '@/components/Pricing';
import FAQ from '@/components/FAQ';
import Newsletter from '@/components/Newsletter';
import Footer from '@/components/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Palette, Shield, Database, Rocket, Building, Cloud } from 'lucide-react';
import { Link } from 'react-router-dom';

const Index = () => {
  const templates = [
    {
      title: 'SaaS Landing Page',
      description: 'Complete SaaS platform with features, pricing, and testimonials',
      icon: Building,
      href: '/',
      badge: 'Current Page',
      gradient: 'from-blue-500 to-blue-600'
    },
    {
      title: 'Startup App Landing',
      description: 'Mobile app showcase with download links and app preview',
      icon: Rocket,
      href: '/startup',
      badge: 'Mobile Focus',
      gradient: 'from-green-500 to-green-600'
    },
    {
      title: 'AI Tool Platform',
      description: 'AI-powered tool with live demo and advanced features',
      icon: Database,
      href: '/ai-tool',
      badge: 'AI Powered',
      gradient: 'from-purple-500 to-purple-600'
    },
    {
      title: 'Cybersecurity Suite',
      description: 'Enterprise security with compliance and certifications',
      icon: Shield,
      href: '/cybersecurity',
      badge: 'Enterprise',
      gradient: 'from-red-500 to-red-600'
    },
    {
      title: 'Design Agency',
      description: 'Creative portfolio with animations and social links',
      icon: Palette,
      href: '/design-agency',
      badge: 'Creative',
      gradient: 'from-pink-500 to-pink-600'
    },
    {
      title: 'NovaCloud DevOps',
      description: 'AI-powered DevOps platform with predictive scaling',
      icon: Cloud,
      href: '/novacloud',
      badge: 'DevOps AI',
      gradient: 'from-cyan-500 to-cyan-600'
    }
  ];

  return (
    <div className="min-h-screen">
      <Header />
      <div className="pt-16">
        <Hero />
        
        {/* Landing Page Templates Showcase */}
        <section className="py-24 bg-gradient-to-br from-slate-50 to-blue-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <Badge className="mb-4 bg-blue-100 text-blue-700 hover:bg-blue-200">
                6 Complete Landing Pages
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Professional Landing Page Templates
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Explore our collection of professionally designed landing pages, each tailored for different industries and use cases.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {templates.map((template, index) => {
                const IconComponent = template.icon;
                return (
                  <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg overflow-hidden">
                    <CardHeader className="pb-4">
                      <div className="flex items-center justify-between mb-4">
                        <div className={`w-12 h-12 bg-gradient-to-r ${template.gradient} rounded-xl flex items-center justify-center`}>
                          <IconComponent className="h-6 w-6 text-white" />
                        </div>
                        <Badge variant="secondary" className="text-xs">
                          {template.badge}
                        </Badge>
                      </div>
                      <CardTitle className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                        {template.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-600 mb-6 leading-relaxed">
                        {template.description}
                      </p>
                      <Link to={template.href}>
                        <Button className="w-full group-hover:bg-blue-600 transition-colors">
                          View Template
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        <Features />
        <ProductDemo />
        <Testimonials />
        <Stats />
        <Pricing />
        <FAQ />
        <Newsletter />
        <Footer />
      </div>
    </div>
  );
};

export default Index;
