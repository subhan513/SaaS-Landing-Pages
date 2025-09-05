
import { Button } from '@/components/ui/button';
import { Download as DownloadIcon, Smartphone } from 'lucide-react';

const Download = () => {
  return (
    <section className="py-24 bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to boost your
            <span className="bg-gradient-to-r from-yellow-400 to-pink-400 bg-clip-text text-transparent"> productivity?</span>
          </h2>
          <p className="text-xl text-blue-100 mb-12 max-w-2xl mx-auto">
            Join over 500,000 users who have transformed their daily workflow with TaskFlow.
          </p>

          {/* App Store Buttons - Fixed visibility and styling */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
            <Button 
              size="lg" 
              className="bg-black hover:bg-gray-800 text-white px-8 py-6 text-lg font-semibold rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-105 border-2 border-white/20 min-w-[200px]"
            >
              <div className="flex items-center">
                <Smartphone className="mr-4 h-8 w-8" />
                <div className="text-left">
                  <div className="text-sm text-gray-300">Download on the</div>
                  <div className="text-xl font-bold text-white">App Store</div>
                </div>
              </div>
            </Button>
            
            <Button 
              size="lg" 
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-6 text-lg font-semibold rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-105 border-2 border-white/20 min-w-[200px]"
            >
              <div className="flex items-center">
                <DownloadIcon className="mr-4 h-8 w-8" />
                <div className="text-left">
                  <div className="text-sm text-gray-200">Get it on</div>
                  <div className="text-xl font-bold text-white">Google Play</div>
                </div>
              </div>
            </Button>
          </div>

          {/* Download Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-white">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <div className="text-4xl font-bold mb-2">500K+</div>
              <div className="text-blue-200">Downloads</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <div className="text-4xl font-bold mb-2">4.8</div>
              <div className="text-blue-200">App Store Rating</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <div className="text-4xl font-bold mb-2">50K+</div>
              <div className="text-blue-200">Reviews</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Download;
