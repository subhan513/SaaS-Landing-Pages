
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ExternalLink, Heart, Eye } from 'lucide-react';

const socialPlatforms = [
  {
    name: "Dribbble",
    handle: "@creativestudio",
    followers: "12.5K",
    gradient: "from-pink-500 to-rose-500",
    preview: "Latest shot: Mobile Banking App UI",
    likes: "2.3K"
  },
  {
    name: "Behance",
    handle: "@creativestudio",
    followers: "8.7K",
    gradient: "from-blue-600 to-blue-800",
    preview: "Project: E-commerce Redesign Case Study",
    likes: "1.8K"
  },
  {
    name: "Instagram",
    handle: "@creativestudio_design",
    followers: "15.2K",
    gradient: "from-purple-600 via-pink-600 to-orange-500",
    preview: "Behind the scenes: Design process",
    likes: "956"
  }
];

const SocialLinks = () => {
  return (
    <section className="py-24 bg-gradient-to-br from-purple-50 to-pink-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            Follow Our
            <span className="block bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Creative Journey
            </span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Stay updated with our latest work, design insights, and creative process across our social platforms.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {socialPlatforms.map((platform, index) => (
            <Card 
              key={index} 
              className="border-0 shadow-xl hover:shadow-2xl transition-all duration-500 group hover:-translate-y-2 overflow-hidden bg-white"
            >
              <div className={`h-32 bg-gradient-to-r ${platform.gradient} relative`}>
                <div className="absolute inset-0 bg-black/10"></div>
                <div className="relative z-10 p-6 text-white">
                  <h3 className="text-2xl font-bold mb-1">{platform.name}</h3>
                  <p className="text-white/80">{platform.handle}</p>
                </div>
              </div>
              
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-slate-900">{platform.followers}</p>
                    <p className="text-sm text-slate-600">Followers</p>
                  </div>
                  <Button size="sm" className={`bg-gradient-to-r ${platform.gradient} hover:opacity-90 text-white`}>
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Follow
                  </Button>
                </div>
                
                <div className="bg-slate-50 rounded-lg p-4 mb-4">
                  <p className="text-sm text-slate-700 mb-2">{platform.preview}</p>
                  <div className="flex items-center text-xs text-slate-500">
                    <Heart className="h-3 w-3 mr-1" />
                    {platform.likes} likes
                    <Eye className="h-3 w-3 ml-3 mr-1" />
                    {Math.round(parseInt(platform.likes.replace('K', '000').replace('.', '')) * 0.8)} views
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

export default SocialLinks;
