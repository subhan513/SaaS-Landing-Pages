
import { Button } from '@/components/ui/button';
import { ArrowRight, Palette, Zap, Star } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const Hero = () => {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-32 h-32 bg-white/10 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-yellow-300/20 rounded-full blur-lg animate-bounce"></div>
        <div className="absolute bottom-20 left-1/4 w-40 h-40 bg-blue-400/10 rounded-full blur-2xl animate-pulse"></div>
        <div className="absolute bottom-40 right-1/3 w-28 h-28 bg-green-300/15 rounded-full blur-xl animate-bounce"></div>
      </div>

      {/* Navigation */}
      <nav className="relative z-10 flex items-center justify-between p-6 lg:px-8">
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center">
            <Palette className="h-6 w-6 text-purple-600" />
          </div>
          <span className="text-white font-bold text-xl">CreativeStudio</span>
        </div>
        
        <div className="hidden md:flex items-center space-x-8 text-white/90">
          <a href="/" className="hover:text-white transition-colors">SaaS</a>
          <a href="/startup" className="hover:text-white transition-colors">Startup</a>
          <a href="/ai-tool" className="hover:text-white transition-colors">AI Tool</a>
          <a href="/cybersecurity" className="hover:text-white transition-colors">Security</a>
          <span className="text-white font-medium">Design Agency</span>
        </div>
      </nav>

      {/* Hero content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-32">
        <div className="text-center">
          <Badge className="mb-6 bg-white/20 text-white border-white/30 hover:bg-white/30">
            <Star className="h-4 w-4 mr-2" />
            Award-winning design studio
          </Badge>
          
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-8 leading-tight">
            We Create
            <span className="block bg-gradient-to-r from-yellow-300 via-pink-300 to-purple-300 bg-clip-text text-transparent animate-pulse">
              Digital Magic
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto leading-relaxed">
            From stunning UI/UX designs to complete brand identities, we craft digital experiences 
            that captivate audiences and drive results.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-purple-600 hover:bg-white/90 text-lg px-8 py-4 rounded-full shadow-2xl transform hover:scale-105 transition-all duration-300">
              View Our Work
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 text-lg px-8 py-4 rounded-full backdrop-blur-sm">
              <Zap className="mr-2 h-5 w-5" />
              Start a Project
            </Button>
          </div>
        </div>

        {/* Creative visual elements */}
        <div className="mt-20 relative">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 transform rotate-3 hover:rotate-6 transition-transform duration-300">
              <div className="w-full h-24 bg-gradient-to-r from-pink-300 to-purple-300 rounded-lg mb-4"></div>
              <div className="h-3 bg-white/30 rounded mb-2"></div>
              <div className="h-3 bg-white/20 rounded w-2/3"></div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 transform -rotate-2 hover:-rotate-6 transition-transform duration-300">
              <div className="w-full h-24 bg-gradient-to-r from-yellow-300 to-orange-300 rounded-lg mb-4"></div>
              <div className="h-3 bg-white/30 rounded mb-2"></div>
              <div className="h-3 bg-white/20 rounded w-3/4"></div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 transform rotate-1 hover:rotate-4 transition-transform duration-300">
              <div className="w-full h-24 bg-gradient-to-r from-blue-300 to-green-300 rounded-lg mb-4"></div>
              <div className="h-3 bg-white/30 rounded mb-2"></div>
              <div className="h-3 bg-white/20 rounded w-1/2"></div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 transform -rotate-1 hover:-rotate-3 transition-transform duration-300">
              <div className="w-full h-24 bg-gradient-to-r from-pink-300 to-blue-300 rounded-lg mb-4"></div>
              <div className="h-3 bg-white/30 rounded mb-2"></div>
              <div className="h-3 bg-white/20 rounded w-5/6"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
