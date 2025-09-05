
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, Shield, Scan, FileText, AlertTriangle, Users } from 'lucide-react';

const features = [
  {
    category: "Vulnerability Management",
    icon: Scan,
    items: [
      "Automated vulnerability scanning",
      "Risk-based prioritization",
      "Patch management workflows",
      "Asset discovery and inventory"
    ]
  },
  {
    category: "Compliance & Auditing",
    icon: FileText,
    items: [
      "SOC 2 Type II reporting",
      "ISO 27001 compliance tracking",
      "GDPR data protection audit",
      "Automated evidence collection"
    ]
  },
  {
    category: "Incident Response",
    icon: AlertTriangle,
    items: [
      "Automated threat containment",
      "Forensic investigation tools",
      "Incident timeline reconstruction",
      "Post-incident analysis reports"
    ]
  },
  {
    category: "Identity & Access Management",
    icon: Users,
    items: [
      "Multi-factor authentication",
      "Role-based access controls",
      "Privileged account monitoring",
      "Access certification campaigns"
    ]
  }
];

const Features = () => {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-200 mb-6">
            <Shield className="h-4 w-4 mr-2" />
            Complete Security Platform
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            Comprehensive Audit &
            <span className="block text-blue-600">Compliance Features</span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Everything you need to maintain security posture and regulatory compliance 
            in one integrated platform.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="border-0 shadow-lg">
              <CardHeader className="pb-4">
                <div className="flex items-center space-x-4">
                  <div className="bg-blue-600 w-12 h-12 rounded-xl flex items-center justify-center">
                    <feature.icon className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="text-xl text-slate-900">
                    {feature.category}
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {feature.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                      <span className="text-slate-600">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
