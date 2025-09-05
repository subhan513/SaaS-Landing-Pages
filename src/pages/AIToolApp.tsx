
import Header from '@/components/ai-tool/Header';
import Hero from '@/components/ai-tool/Hero';
import Demo from '@/components/ai-tool/Demo';
import Features from '@/components/ai-tool/Features';
import UseCases from '@/components/ai-tool/UseCases';
import Testimonials from '@/components/ai-tool/Testimonials';
import Pricing from '@/components/ai-tool/Pricing';
import Newsletter from '@/components/ai-tool/Newsletter';
import Footer from '@/components/ai-tool/Footer';
import Breadcrumbs from '@/components/Breadcrumbs';

const AIToolApp = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      <Header />
      <div className="pt-16">
        <Breadcrumbs />
        <Hero />
        <Demo />
        <Features />
        <UseCases />
        <Testimonials />
        <Pricing />
        <Newsletter />
        <Footer />
      </div>
    </div>
  );
};

export default AIToolApp;
