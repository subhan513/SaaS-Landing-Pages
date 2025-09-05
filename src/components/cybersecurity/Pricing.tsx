
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, Shield, Users, Building } from 'lucide-react';

const plans = [
  {
    name: "Professional",
    price: "$99",
    period: "per user/month",
    description: "Perfect for growing teams",
    icon: Users,
    features: [
      "Up to 50 users",
      "Basic vulnerability scanning",
      "Standard compliance reporting",
      "Email support",
      "99.5% uptime SLA"
    ],
    popular: false
  },
  {
    name: "Enterprise",
    price: "$299",
    period: "per user/month",
    description: "For large organizations",
    icon: Building,
    features: [
      "Unlimited users",
      "Advanced threat detection",
      "Real-time monitoring",
      "Custom compliance frameworks",
      "24/7 phone support",
      "99.9% uptime SLA",
      "Dedicated customer success manager"
    ],
    popular: true
  },
  {
    name: "Enterprise Plus",
    price: "Custom",
    period: "contact sales",
    description: "Maximum security & compliance",
    icon: Shield,
    features: [
      "Everything in Enterprise",
      "Custom integrations",
      "On-premise deployment option",
      "White-label solution",
      "Custom SLA agreements",
      "Dedicated security team",
      "Priority feature development"
    ],
    popular: false
  }
];

const Pricing = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            Enterprise Security
            <span className="block text-blue-600">Pricing Plans</span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Flexible pricing designed for teams of all sizes. All plans include 
            core security features and compliance tools.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {plans.map((plan, index) => (
            <Card key={index} className={`relative border-2 ${plan.popular ? 'border-blue-500 shadow-xl scale-105' : 'border-slate-200'}`}>
              {plan.popular && (
                <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-blue-600 hover:bg-blue-700 text-white">
                  Most Popular
                </Badge>
              )}
              
              <CardHeader className="text-center pb-6">
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 ${plan.popular ? 'bg-blue-600' : 'bg-slate-100'}`}>
                  <plan.icon className={`h-8 w-8 ${plan.popular ? 'text-white' : 'text-slate-600'}`} />
                </div>
                <CardTitle className="text-2xl font-bold text-slate-900">
                  {plan.name}
                </CardTitle>
                <p className="text-slate-600">{plan.description}</p>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-slate-900">{plan.price}</span>
                  {plan.price !== "Custom" && (
                    <span className="text-slate-600 ml-2">{plan.period}</span>
                  )}
                  {plan.price === "Custom" && (
                    <span className="text-slate-600 ml-2">{plan.period}</span>
                  )}
                </div>
              </CardHeader>

              <CardContent>
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                      <span className="text-slate-600">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button 
                  className={`w-full ${plan.popular ? 'bg-blue-600 hover:bg-blue-700' : 'bg-slate-900 hover:bg-slate-800'} text-white`}
                  size="lg"
                >
                  {plan.price === "Custom" ? "Contact Sales" : "Start Free Trial"}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Enterprise Features */}
        <div className="bg-slate-50 rounded-3xl p-8 text-center">
          <h3 className="text-2xl font-bold text-slate-900 mb-4">
            All Enterprise Plans Include
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="bg-blue-100 w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3">
                <Shield className="h-6 w-6 text-blue-600" />
              </div>
              <p className="text-slate-700 font-medium">Advanced Security</p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
              <p className="text-slate-700 font-medium">Compliance Ready</p>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3">
                <Users className="h-6 w-6 text-purple-600" />
              </div>
              <p className="text-slate-700 font-medium">Team Collaboration</p>
            </div>
            <div className="text-center">
              <div className="bg-orange-100 w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3">
                <Building className="h-6 w-6 text-orange-600" />
              </div>
              <p className="text-slate-700 font-medium">Enterprise Support</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
