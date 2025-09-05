
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { CalendarDays, Clock, Users, ArrowRight, CheckCircle } from 'lucide-react';

const Demo = () => {
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Demo request:', { email, company });
    setEmail('');
    setCompany('');
  };

  return (
    <section className="py-24 bg-gradient-to-br from-blue-900 via-slate-900 to-blue-900 text-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 animate-pulse">
          <CheckCircle className="h-24 w-24" />
        </div>
        <div className="absolute bottom-20 right-20 animate-pulse delay-1000">
          <Users className="h-20 w-20" />
        </div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Secure
              <span className="block text-blue-400">Your Organization?</span>
            </h2>
            <p className="text-xl text-slate-300 mb-8 leading-relaxed">
              Book a personalized demo with our security experts and see how 
              SecureGuard Pro can transform your cybersecurity posture.
            </p>

            <div className="space-y-6 mb-8">
              <div className="flex items-center space-x-4">
                <div className="bg-blue-600 w-12 h-12 rounded-xl flex items-center justify-center">
                  <CalendarDays className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">30-Minute Demo</h3>
                  <p className="text-slate-300">Tailored to your specific security needs</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="bg-green-600 w-12 h-12 rounded-xl flex items-center justify-center">
                  <Users className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Expert Consultation</h3>
                  <p className="text-slate-300">Security assessment and recommendations</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="bg-purple-600 w-12 h-12 rounded-xl flex items-center justify-center">
                  <Clock className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Quick Setup</h3>
                  <p className="text-slate-300">Get started with implementation in 24 hours</p>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-6 text-sm text-slate-400">
              <div className="flex items-center">
                <CheckCircle className="h-4 w-4 mr-2 text-green-400" />
                No credit card required
              </div>
              <div className="flex items-center">
                <CheckCircle className="h-4 w-4 mr-2 text-green-400" />
                Free security assessment
              </div>
            </div>
          </div>

          {/* Right Form */}
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-white mb-6">
                Book Your Demo
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Input
                    type="email"
                    placeholder="Work email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="bg-white/10 border-white/20 text-white placeholder:text-slate-300 focus:bg-white/20"
                  />
                </div>
                
                <div>
                  <Input
                    type="text"
                    placeholder="Company name"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    required
                    className="bg-white/10 border-white/20 text-white placeholder:text-slate-300 focus:bg-white/20"
                  />
                </div>

                <Button 
                  type="submit" 
                  size="lg" 
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 text-lg font-semibold group"
                >
                  Schedule Demo
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </form>

              <p className="text-sm text-slate-300 mt-4 text-center">
                Typically replies within 2 hours during business hours
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Demo;
