
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Zap, Mail } from 'lucide-react';

const Newsletter = () => {
  return (
    <section className="py-24 bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="border-0 shadow-2xl bg-gradient-to-br from-blue-600 to-purple-600 text-white overflow-hidden relative">
          <div className="absolute inset-0 bg-black/10"></div>
          <CardHeader className="relative z-10 text-center pb-8">
            <Badge className="mb-4 bg-white/20 text-white border-white/30 hover:bg-white/30 mx-auto w-fit">
              <Zap className="h-4 w-4 mr-2" />
              Stay Updated
            </Badge>
            <CardTitle className="text-3xl md:text-4xl font-bold mb-4">
              Get the Latest Updates
            </CardTitle>
            <p className="text-blue-100 text-lg max-w-2xl mx-auto">
              Be the first to know about new features, updates, and exclusive tips for maximizing your productivity with AppFlow.
            </p>
          </CardHeader>
          <CardContent className="relative z-10 pb-12">
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <div className="flex-1 relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-white/70" />
                <Input 
                  placeholder="Enter your email" 
                  className="pl-10 bg-white/20 border-2 border-white/30 text-white placeholder:text-white/70 focus:bg-white/30 focus:border-white/50 h-12 backdrop-blur-sm"
                />
              </div>
              <Button className="bg-white text-blue-600 hover:bg-blue-50 font-semibold whitespace-nowrap h-12 px-6 border-2 border-white shadow-lg hover:shadow-xl transition-all duration-200">
                Subscribe
              </Button>
            </div>
            <p className="text-center text-blue-100 text-sm mt-4">
              No spam, unsubscribe at any time.
            </p>
            
            <div className="flex justify-center space-x-6 mt-8 text-sm text-blue-100">
              <a href="/" className="hover:text-white transition-colors underline-offset-4 hover:underline">SaaS</a>
              <a href="/ai-tool" className="hover:text-white transition-colors underline-offset-4 hover:underline">AI Tool</a>
              <a href="/cybersecurity" className="hover:text-white transition-colors underline-offset-4 hover:underline">Security</a>
              <a href="/design-agency" className="hover:text-white transition-colors underline-offset-4 hover:underline">Design Agency</a>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default Newsletter;
