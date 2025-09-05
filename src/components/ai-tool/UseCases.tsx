
import { FileText, MessageSquare, Code, Image, BarChart3, Mail } from 'lucide-react';

const UseCases = () => {
  const useCases = [
    {
      icon: FileText,
      title: "Content Creation",
      description: "Generate blog posts, articles, social media content, and marketing copy that engages your audience.",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      icon: MessageSquare,
      title: "Customer Support",
      description: "Automate customer inquiries with intelligent responses that understand context and intent.",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      icon: Code,
      title: "Code Assistance",
      description: "Debug code, generate functions, explain complex algorithms, and accelerate your development workflow.",
      gradient: "from-green-500 to-emerald-500"
    },
    {
      icon: Image,
      title: "Creative Design",
      description: "Generate ideas for designs, write creative briefs, and brainstorm innovative concepts.",
      gradient: "from-orange-500 to-red-500"
    },
    {
      icon: BarChart3,
      title: "Data Analysis",
      description: "Analyze trends, generate insights, and create comprehensive reports from your business data.",
      gradient: "from-indigo-500 to-blue-500"
    },
    {
      icon: Mail,
      title: "Email Marketing",
      description: "Craft compelling email campaigns, subject lines, and personalized messages that convert.",
      gradient: "from-teal-500 to-cyan-500"
    }
  ];

  return (
    <section className="py-24 bg-white dark:bg-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Endless
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"> Possibilities</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Discover how our AI can transform every aspect of your work, from creative tasks to complex problem-solving.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {useCases.map((useCase, index) => (
            <div 
              key={index}
              className="group relative bg-gradient-to-br from-gray-50 to-white dark:from-slate-700 dark:to-slate-800 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-200 dark:border-gray-600"
            >
              {/* Gradient Border Effect */}
              <div className={`absolute inset-0 bg-gradient-to-r ${useCase.gradient} rounded-3xl opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>
              
              <div className="relative z-10">
                <div className="mb-6">
                  <div className={`w-16 h-16 bg-gradient-to-r ${useCase.gradient} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    <useCase.icon className="h-8 w-8 text-white" />
                  </div>
                </div>
                
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 group-hover:bg-clip-text transition-all duration-300">
                  {useCase.title}
                </h3>
                
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  {useCase.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UseCases;
