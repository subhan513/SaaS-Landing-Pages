
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Shield, Award, CheckCircle, Lock } from 'lucide-react';

const certifications = [
  {
    name: "SOC 2 Type II",
    description: "Annual third-party security audit",
    icon: Shield,
    status: "Certified"
  },
  {
    name: "ISO 27001",
    description: "Information security management",
    icon: Award,
    status: "Certified"
  },
  {
    name: "GDPR Compliant",
    description: "European data protection regulation",
    icon: Lock,
    status: "Verified"
  },
  {
    name: "HIPAA Ready",
    description: "Healthcare information protection",
    icon: CheckCircle,
    status: "Compliant"
  }
];

const frameworks = [
  "NIST Cybersecurity Framework",
  "CIS Controls",
  "OWASP Top 10",
  "SANS Critical Security Controls",
  "FedRAMP Moderate",
  "PCI DSS Level 1"
];

const Certifications = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            Security Certifications &
            <span className="block text-blue-600">Compliance Standards</span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Our platform meets the highest industry standards and regulatory requirements 
            to ensure your data is always protected.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {certifications.map((cert, index) => (
            <Card key={index} className="border-2 border-green-200 bg-green-50 hover:shadow-lg transition-all duration-300">
              <CardContent className="p-6 text-center">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <cert.icon className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">
                  {cert.name}
                </h3>
                <p className="text-sm text-slate-600 mb-3">
                  {cert.description}
                </p>
                <Badge className="bg-green-600 hover:bg-green-700 text-white">
                  {cert.status}
                </Badge>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Compliance Frameworks */}
        <div className="bg-slate-50 rounded-3xl p-8">
          <h3 className="text-2xl font-bold text-slate-900 text-center mb-8">
            Supported Compliance Frameworks
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {frameworks.map((framework, index) => (
              <div key={index} className="flex items-center space-x-3 bg-white p-4 rounded-xl">
                <CheckCircle className="h-5 w-5 text-blue-600 flex-shrink-0" />
                <span className="text-slate-700 font-medium">{framework}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;
