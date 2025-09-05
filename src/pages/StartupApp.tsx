
import Header from '@/components/startup/Header';
import Hero from '@/components/startup/Hero';
import Features from '@/components/startup/Features';
import AppPreview from '@/components/startup/AppPreview';
import Testimonials from '@/components/startup/Testimonials';
import Download from '@/components/startup/Download';
import Newsletter from '@/components/startup/Newsletter';
import Footer from '@/components/startup/Footer';
import Breadcrumbs from '@/components/Breadcrumbs';

const StartupApp = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <div className="pt-16">
        <Breadcrumbs />
        <Hero />
        <Features />
        <AppPreview />
        <Testimonials />
        <Download />
        <Newsletter />
        <Footer />
      </div>
    </div>
  );
};

export default StartupApp;
