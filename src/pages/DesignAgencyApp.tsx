
import Header from '@/components/design-agency/Header';
import Hero from '@/components/design-agency/Hero';
import Services from '@/components/design-agency/Services';
import Portfolio from '@/components/design-agency/Portfolio';
import Testimonials from '@/components/design-agency/Testimonials';
import SocialLinks from '@/components/design-agency/SocialLinks';
import Contact from '@/components/design-agency/Contact';
import Footer from '@/components/design-agency/Footer';
import Breadcrumbs from '@/components/Breadcrumbs';

const DesignAgencyApp = () => {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <div className="pt-16">
        <Breadcrumbs />
        <Hero />
        <Services />
        <Portfolio />
        <Testimonials />
        <SocialLinks />
        <Contact />
        <Footer />
      </div>
    </div>
  );
};

export default DesignAgencyApp;
