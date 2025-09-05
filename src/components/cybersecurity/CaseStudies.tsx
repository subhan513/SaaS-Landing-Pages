
import { Card, CardContent } from '@/components/ui/card';

const clientLogos = [
  { name: "TechCorp", logo: "TC" },
  { name: "Global Bank", logo: "GB" },
  { name: "HealthSystem", logo: "HS" },
  { name: "RetailChain", logo: "RC" },
  { name: "Manufacturing Co", logo: "MC" },
  { name: "Insurance Group", logo: "IG" }
];

const caseStudies = [
  {
    company: "Global Financial Services",
    industry: "Banking & Finance",
    challenge: "Needed to achieve SOC 2 compliance within 6 months",
    result: "Achieved certification 2 months early with 99.7% audit score",
    metrics: ["50% faster compliance", "Zero security incidents", "$2M cost savings"]
  },
  {
    company: "Healthcare Network",
    industry: "Healthcare",
    challenge: "Required HIPAA compliance across 50+ locations",
    result: "Implemented comprehensive security controls and monitoring",
    metrics: ["100% HIPAA compliance", "75% reduction in vulnerabilities", "24/7 monitoring"]
  },
  {
    company: "E-commerce Platform",
    industry: "Technology",
    challenge: "Rapid growth requiring scalable security infrastructure",
    result: "Deployed enterprise security across global operations",
    metrics: ["500% business growth", "Zero data breaches", "99.9% uptime"]
  }
];

const CaseStudies = () => {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Client Logos */}
        <div className="text-center mb-16">
          <h3 className="text-lg font-semibold text-slate-600 mb-8">
            Trusted by Industry Leaders
          </h3>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-8 items-center justify-items-center">
            {clientLogos.map((client, index) => (
              <div key={index} className="bg-white w-20 h-20 rounded-2xl shadow-md flex items-center justify-center">
                <span className="text-slate-700 font-bold text-lg">{client.logo}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Case Studies */}
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 text-center mb-6">
            Success Stories &
            <span className="block text-blue-600">Case Studies</span>
          </h2>
          <p className="text-xl text-slate-600 text-center max-w-3xl mx-auto mb-12">
            See how organizations like yours have transformed their security posture 
            and achieved compliance with our platform.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {caseStudies.map((study, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardContent className="p-8">
                  <div className="mb-6">
                    <h3 className="text-xl font-bold text-slate-900 mb-2">
                      {study.company}
                    </h3>
                    <p className="text-blue-600 font-semibold text-sm">
                      {study.industry}
                    </p>
                  </div>

                  <div className="mb-6">
                    <h4 className="font-semibold text-slate-900 mb-2">Challenge:</h4>
                    <p className="text-slate-600 text-sm">
                      {study.challenge}
                    </p>
                  </div>

                  <div className="mb-6">
                    <h4 className="font-semibold text-slate-900 mb-2">Result:</h4>
                    <p className="text-slate-600 text-sm">
                      {study.result}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-slate-900 mb-3">Key Metrics:</h4>
                    <ul className="space-y-2">
                      {study.metrics.map((metric, metricIndex) => (
                        <li key={metricIndex} className="flex items-center text-sm">
                          <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                          <span className="text-slate-600">{metric}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;
