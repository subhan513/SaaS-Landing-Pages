
import { useState } from 'react';
import NovaHeader from '@/components/novacloud/Header';
import NovaHero from '@/components/novacloud/Hero';
import NovaDemo from '@/components/novacloud/Demo';
import NovaHowItWorks from '@/components/novacloud/HowItWorks';
import NovaFeatures from '@/components/novacloud/Features';
import NovaComparison from '@/components/novacloud/Comparison';
import NovaTestimonials from '@/components/novacloud/Testimonials';
import NovaPricing from '@/components/novacloud/Pricing';
import NovaCTA from '@/components/novacloud/CTA';
import NovaFooter from '@/components/novacloud/Footer';
import Breadcrumbs from '@/components/Breadcrumbs';

const NovaCloudApp = () => {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={`min-h-screen transition-all duration-300 ${darkMode ? 'dark bg-gray-900' : 'bg-white'}`}>
      <NovaHeader darkMode={darkMode} setDarkMode={setDarkMode} />
      <div className="pt-16">
        <Breadcrumbs />
        <NovaHero />
        <NovaDemo />
        <NovaHowItWorks />
        <NovaFeatures />
        <NovaComparison />
        <NovaTestimonials />
        <NovaPricing />
        <NovaCTA />
        <NovaFooter />
      </div>
    </div>
  );
};

export default NovaCloudApp;
