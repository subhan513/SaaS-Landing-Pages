
import { Card, CardContent } from '@/components/ui/card';
import { Shield, Eye, Clock, Users, TrendingUp, Lock } from 'lucide-react';

const benefits = [
  {
    icon: Shield,
    title: "Advanced Threat Protection",
    description: "AI-powered threat detection that identifies and neutralizes security risks before they impact your business."
  },
  {
    icon: Eye,
    title: "Real-Time Monitoring",
    description: "24/7 continuous monitoring of your infrastructure with instant alerts and automated response protocols."
  },
  {
    icon: Clock,
    title: "Rapid Incident Response",
    description: "Mean time to detection under 2 minutes with automated containment and remediation workflows."
  },
  {
    icon: Users,
    title: "Compliance Automation",
    description: "Automated compliance reporting for SOC 2, ISO 27001, GDPR, HIPAA, and other regulatory frameworks."
  },
  {
    icon: TrendingUp,
    title: "Risk Analytics",
    description: "Comprehensive risk assessment with predictive analytics and detailed security posture reporting."
  },
  {
    icon: Lock,
    title: "Zero-Trust Security",
    description: "Implement zero-trust principles with identity verification and least-privilege access controls."
  }
];

const Benefits = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            Why Leading Companies Choose
            <span className="block text-blue-600">SecureGuard Pro</span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Comprehensive security solutions that scale with your business while maintaining 
            the highest standards of protection and compliance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 group">
              <CardContent className="p-8">
                <div className="bg-blue-50 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-100 transition-colors">
                  <benefit.icon className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">
                  {benefit.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {benefit.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;
