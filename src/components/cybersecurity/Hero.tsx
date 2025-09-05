
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Lock, Shield, CheckCircle, ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 animate-pulse">
          <Shield className="h-16 w-16" />
        </div>
        <div className="absolute top-40 right-32 animate-pulse delay-1000">
          <Lock className="h-12 w-12" />
        </div>
        <div className="absolute bottom-32 left-1/3 animate-pulse delay-2000">
          <CheckCircle className="h-14 w-14" />
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center">
          {/* Trust Badge */}
          <div className="flex justify-center mb-8">
            <Badge className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 text-sm font-semibold">
              <Lock className="h-4 w-4 mr-2" />
              SOC 2 Type II Certified
            </Badge>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
            Enterprise-Grade
            <span className="block bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Cybersecurity
            </span>
            <span className="block">Made Simple</span>
          </h1>

          <p className="text-xl md:text-2xl text-slate-300 mb-12 max-w-4xl mx-auto leading-relaxed">
            Protect your organization with comprehensive security audits, compliance monitoring, 
            and threat detection. Trusted by Fortune 500 companies worldwide.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg rounded-xl shadow-xl">
              Book Demo
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="border-white text-white hover:bg-white hover:text-slate-900 px-8 py-4 text-lg rounded-xl"
            >
              Start Free Trial
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-wrap justify-center items-center gap-8 text-slate-400 text-sm">
            <div className="flex items-center">
              <CheckCircle className="h-5 w-5 mr-2 text-green-400" />
              99.9% Uptime SLA
            </div>
            <div className="flex items-center">
              <Shield className="h-5 w-5 mr-2 text-blue-400" />
              Zero-Trust Architecture
            </div>
            <div className="flex items-center">
              <Lock className="h-5 w-5 mr-2 text-yellow-400" />
              End-to-End Encryption
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
