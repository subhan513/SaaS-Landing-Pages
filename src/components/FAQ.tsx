
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';

const FAQ = () => {
  const [openItem, setOpenItem] = useState<number | null>(null);

  const faqs = [
    {
      question: "How does the free trial work?",
      answer: "Our 14-day free trial gives you full access to all Professional plan features. No credit card required to start. You can cancel anytime during the trial period without any charges."
    },
    {
      question: "Can I change my plan at any time?",
      answer: "Yes! You can upgrade or downgrade your plan at any time. When you upgrade, you'll only pay the prorated difference. When you downgrade, the change takes effect at your next billing cycle."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept all major credit cards (Visa, MasterCard, American Express), PayPal, and bank transfers for Enterprise customers. All payments are processed securely through Stripe."
    },
    {
      question: "Is my data secure?",
      answer: "Absolutely. We use bank-grade encryption, are SOC 2 compliant, and follow strict security protocols. Your data is stored in secure, redundant data centers with 24/7 monitoring."
    },
    {
      question: "Do you offer customer support?",
      answer: "Yes! We provide email support for all plans, priority support for Professional plans, and 24/7 phone support for Enterprise customers. Our average response time is under 2 hours."
    },
    {
      question: "Can I integrate with other tools?",
      answer: "We offer 200+ integrations with popular tools like Slack, Zapier, Salesforce, and more. Plus, our API allows you to build custom integrations for your specific needs."
    }
  ];

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Frequently asked
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"> questions</span>
          </h2>
          <p className="text-xl text-gray-600">
            Everything you need to know about our platform and services.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <Collapsible
              key={index}
              open={openItem === index}
              onOpenChange={() => setOpenItem(openItem === index ? null : index)}
            >
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 hover:shadow-md transition-all duration-300">
                <CollapsibleTrigger className="w-full p-6 text-left flex items-center justify-between hover:bg-gray-50 rounded-2xl transition-colors">
                  <h3 className="text-xl font-semibold text-gray-900 pr-4">
                    {faq.question}
                  </h3>
                  <ChevronDown 
                    className={`h-6 w-6 text-gray-500 transition-transform duration-300 flex-shrink-0 ${
                      openItem === index ? 'rotate-180' : ''
                    }`}
                  />
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <div className="px-6 pb-6">
                    <p className="text-gray-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </CollapsibleContent>
              </div>
            </Collapsible>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">
            Still have questions?
          </p>
          <a 
            href="#contact" 
            className="text-blue-600 hover:text-blue-700 font-semibold text-lg underline"
          >
            Get in touch with our team
          </a>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
