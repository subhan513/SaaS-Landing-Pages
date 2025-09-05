
import Header from '@/components/cybersecurity/Header';
import Hero from '@/components/cybersecurity/Hero';
import Benefits from '@/components/cybersecurity/Benefits';
import Features from '@/components/cybersecurity/Features';
import Certifications from '@/components/cybersecurity/Certifications';
import CaseStudies from '@/components/cybersecurity/CaseStudies';
import Pricing from '@/components/cybersecurity/Pricing';
import Demo from '@/components/cybersecurity/Demo';
import Footer from '@/components/cybersecurity/Footer';
import Breadcrumbs from '@/components/Breadcrumbs';

const CybersecurityApp = () => {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <Header />
      <div className="pt-16">
        <Breadcrumbs />
        <Hero />
        <Benefits />
        <Features />
        <Certifications />
        <CaseStudies />
        <Pricing />
        <Demo />
        <Footer />
      </div>
    </div>
  );
};

export default CybersecurityApp;
