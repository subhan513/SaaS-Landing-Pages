
import { Card, CardContent } from '@/components/ui/card';
import { Palette, Smartphone, Globe, Zap, Eye, Code } from 'lucide-react';

const services = [
  {
    icon: Palette,
    title: "Brand Identity",
    description: "Complete brand development from logo design to brand guidelines and visual identity systems.",
    gradient: "from-purple-500 to-pink-500"
  },
  {
    icon: Smartphone,
    title: "Mobile App Design",
    description: "User-centered mobile app designs that provide seamless experiences across all devices.",
    gradient: "from-blue-500 to-cyan-500"
  },
  {
    icon: Globe,
    title: "Web Design",
    description: "Modern, responsive websites that convert visitors into customers with stunning visuals.",
    gradient: "from-green-500 to-teal-500"
  },
  {
    icon: Zap,
    title: "UI/UX Design",
    description: "Intuitive user interfaces and experiences that delight users and achieve business goals.",
    gradient: "from-yellow-500 to-orange-500"
  },
  {
    icon: Eye,
    title: "Visual Design",
    description: "Eye-catching graphics, illustrations, and visual content that tells your brand story.",
    gradient: "from-pink-500 to-rose-500"
  },
  {
    icon: Code,
    title: "Design Systems",
    description: "Scalable design systems and component libraries for consistent user experiences.",
    gradient: "from-indigo-500 to-purple-500"
  }
];

const Services = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            Our Creative
            <span className="block bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Services
            </span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            We offer a full spectrum of design services to bring your vision to life with creativity and precision.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card 
              key={index} 
              className="border-0 shadow-xl hover:shadow-2xl transition-all duration-500 group hover:-translate-y-2 bg-gradient-to-br from-white to-slate-50"
            >
              <CardContent className="p-8">
                <div className={`bg-gradient-to-r ${service.gradient} w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  <service.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-purple-600 transition-colors">
                  {service.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {service.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
