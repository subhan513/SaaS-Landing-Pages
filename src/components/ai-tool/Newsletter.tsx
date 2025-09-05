
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Zap, Mail } from 'lucide-react';

const Newsletter = () => {
  return (
    <section className="py-24 bg-gradient-to-br from-purple-50 to-blue-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="border-0 shadow-2xl bg-gradient-to-br from-purple-600 to-blue-600 text-white overflow-hidden">
          <div className="absolute inset-0 bg-black/10"></div>
          <CardHeader className="relative z-10 text-center pb-8">
            <Badge className="mb-4 bg-white/20 text-white border-white/30 hover:bg-white/30 mx-auto w-fit">
              <Zap className="h-4 w-4 mr-2" />
              AI Insights
            </Badge>
            <CardTitle className="text-3xl md:text-4xl font-bold mb-4">
              Stay Ahead with AI
            </CardTitle>
            <p className="text-purple-100 text-lg max-w-2xl mx-auto">
              Get weekly insights, tips, and updates about AI tools and how to leverage them for maximum productivity.
            </p>
          </CardHeader>
          <CardContent className="relative z-10 pb-12">
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <div className="flex-1 relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
                <Input 
                  placeholder="Enter your email" 
                  className="pl-10 bg-white/10 border-white/30 text-white placeholder:text-white/70 focus:bg-white/20 focus:border-white/50"
                />
              </div>
              <Button className="bg-white text-purple-600 hover:bg-purple-50 font-semibold whitespace-nowrap">
                Subscribe
              </Button>
            </div>
            <p className="text-center text-purple-100 text-sm mt-4">
              Join 50,000+ professionals already using AI to work smarter.
            </p>
            
            <div className="flex justify-center space-x-6 mt-8 text-sm text-purple-100">
              <a href="/" className="hover:text-white transition-colors">SaaS</a>
              <a href="/startup" className="hover:text-white transition-colors">Startup</a>
              <a href="/cybersecurity" className="hover:text-white transition-colors">Security</a>
              <a href="/design-agency" className="hover:text-white transition-colors">Design Agency</a>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default Newsletter;
