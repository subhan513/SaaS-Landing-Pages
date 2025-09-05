
import { Palette, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl flex items-center justify-center">
                <Palette className="h-6 w-6 text-white" />
              </div>
              <span className="text-white font-bold text-xl">CreativeStudio</span>
            </div>
            <p className="text-slate-300 leading-relaxed mb-6 max-w-md">
              We're a passionate team of designers and creatives dedicated to bringing your vision to life through innovative design solutions.
            </p>
            <div className="flex space-x-4">
              <a href="/" className="text-slate-300 hover:text-white transition-colors">SaaS</a>
              <a href="/startup" className="text-slate-300 hover:text-white transition-colors">Startup</a>
              <a href="/ai-tool" className="text-slate-300 hover:text-white transition-colors">AI Tool</a>
              <a href="/cybersecurity" className="text-slate-300 hover:text-white transition-colors">Security</a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold mb-6">Services</h3>
            <ul className="space-y-3 text-slate-300">
              <li><a href="#" className="hover:text-white transition-colors">Brand Identity</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Web Design</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Mobile App Design</a></li>
              <li><a href="#" className="hover:text-white transition-colors">UI/UX Design</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Visual Design</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Design Systems</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-6">Contact</h3>
            <div className="space-y-4 text-slate-300">
              <div className="flex items-center">
                <Mail className="h-5 w-5 mr-3 text-purple-400" />
                <span>hello@creativestudio.com</span>
              </div>
              <div className="flex items-center">
                <Phone className="h-5 w-5 mr-3 text-purple-400" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-start">
                <MapPin className="h-5 w-5 mr-3 text-purple-400 mt-0.5" />
                <span>123 Design Street<br />Creative District, NY 10001</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-slate-400 text-sm mb-4 md:mb-0">
              © 2024 CreativeStudio. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm text-slate-400">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
