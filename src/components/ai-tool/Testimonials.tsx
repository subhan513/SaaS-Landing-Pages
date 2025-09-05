
import { Star } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: "Sarah Chen",
      role: "Content Creator",
      company: "TechBlog Pro",
      content: "This AI tool has revolutionized my content creation process. I can generate high-quality articles in minutes that would normally take hours.",
      rating: 5,
      avatar: "👩‍💼"
    },
    {
      name: "Marcus Rodriguez",
      role: "Software Developer",
      company: "DevCorp",
      content: "The code assistance feature is incredible. It helps me debug complex issues and even suggests optimizations I wouldn't have thought of.",
      rating: 5,
      avatar: "👨‍💻"
    },
    {
      name: "Emily Watson",
      role: "Marketing Director",
      company: "Growth Startup",
      content: "Our email open rates increased by 40% after using the AI to optimize our subject lines and content. It's like having a copywriter on demand.",
      rating: 5,
      avatar: "👩‍🚀"
    },
    {
      name: "David Kim",
      role: "Data Analyst",
      company: "Analytics Inc",
      content: "The AI's ability to analyze complex datasets and generate insights has saved me countless hours. It's become an essential part of my workflow.",
      rating: 5,
      avatar: "👨‍🔬"
    },
    {
      name: "Lisa Thompson",
      role: "Customer Success",
      company: "SaaS Solutions",
      content: "Our customer satisfaction scores improved dramatically after implementing AI-powered support responses. Customers get faster, more accurate help.",
      rating: 5,
      avatar: "👩‍💼"
    },
    {
      name: "Alex Johnson",
      role: "Creative Director",
      company: "Design Studio",
      content: "This AI sparks creativity like nothing else. It helps me brainstorm ideas and overcome creative blocks. It's like having a creative partner available 24/7.",
      rating: 5,
      avatar: "👨‍🎨"
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-slate-900 dark:to-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Loved by
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"> Professionals</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Join thousands of satisfied users who have transformed their workflow with our AI assistant.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="bg-white dark:bg-slate-800 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border border-gray-100 dark:border-gray-700"
            >
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>
              
              <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed italic">
                "{testimonial.content}"
              </p>
              
              <div className="flex items-center gap-4">
                <div className="text-3xl">
                  {testimonial.avatar}
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 dark:text-white">
                    {testimonial.name}
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {testimonial.role} at {testimonial.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
