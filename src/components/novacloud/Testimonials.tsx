
import { Card, CardContent } from '@/components/ui/card';
import { Star } from 'lucide-react';

const NovaTestimonials = () => {
  const testimonials = [
    {
      name: "Sarah Chen",
      role: "CTO at TechFlow",
      avatar: "SC",
      content: "NovaCloud reduced our cloud costs by 45% while improving performance. The AI predictions are incredibly accurate.",
      rating: 5,
      company: "TechFlow"
    },
    {
      name: "Marcus Rodriguez",
      role: "DevOps Lead at CloudScale",
      avatar: "MR",
      content: "Setup took literally 5 minutes. Now our deployments are 10x faster and we haven't had a single outage.",
      rating: 5,
      company: "CloudScale"
    },
    {
      name: "Emily Foster",
      role: "Engineering Manager at DataVault",
      avatar: "EF",
      content: "The predictive scaling is game-changing. Our infrastructure now scales before traffic spikes, not after.",
      rating: 5,
      company: "DataVault"
    }
  ];

  return (
    <section className="py-24 bg-gray-50 dark:bg-gray-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Trusted by Engineering Teams
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            See what industry leaders are saying about NovaCloud's AI-powered DevOps platform
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="hover:shadow-xl transition-all duration-300 border-0 shadow-lg">
              <CardContent className="p-8">
                {/* Rating */}
                <div className="flex gap-1 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                {/* Content */}
                <blockquote className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed mb-6">
                  "{testimonial.content}"
                </blockquote>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 dark:text-white">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      {testimonial.role}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NovaTestimonials;
