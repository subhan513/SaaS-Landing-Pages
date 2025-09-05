
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Zap, Mail, MapPin, Phone } from 'lucide-react';

const Contact = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge className="mb-6 bg-gradient-to-r from-purple-600 to-pink-600 text-white border-0">
            <Zap className="h-4 w-4 mr-2" />
            Let's Create Together
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            Ready to Start Your
            <span className="block bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Creative Project?
            </span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Let's discuss your vision and create something amazing together. Get in touch with our creative team today.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="border-0 shadow-2xl bg-gradient-to-br from-white to-purple-50">
            <CardHeader>
              <CardTitle className="text-2xl text-slate-900">Send us a message</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name</Label>
                  <Input id="firstName" placeholder="John" className="border-slate-200 focus:border-purple-500" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input id="lastName" placeholder="Doe" className="border-slate-200 focus:border-purple-500" />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="john@example.com" className="border-slate-200 focus:border-purple-500" />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="company">Company</Label>
                <Input id="company" placeholder="Your Company" className="border-slate-200 focus:border-purple-500" />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="project">Project Type</Label>
                <select id="project" className="w-full px-3 py-2 border border-slate-200 rounded-md focus:outline-none focus:border-purple-500">
                  <option>Brand Identity</option>
                  <option>Web Design</option>
                  <option>Mobile App Design</option>
                  <option>UI/UX Design</option>
                  <option>Other</option>
                </select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <textarea 
                  id="message" 
                  rows={4} 
                  placeholder="Tell us about your project..." 
                  className="w-full px-3 py-2 border border-slate-200 rounded-md focus:outline-none focus:border-purple-500"
                />
              </div>
              
              <Button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white py-3 rounded-full shadow-xl transform hover:scale-105 transition-all duration-300">
                <Zap className="mr-2 h-5 w-5" />
                Start Your Project
              </Button>
            </CardContent>
          </Card>

          {/* Contact Info */}
          <div className="space-y-8">
            <Card className="border-0 shadow-xl hover:shadow-2xl transition-all duration-300 bg-gradient-to-br from-purple-600 to-pink-600 text-white">
              <CardContent className="p-8">
                <Mail className="h-8 w-8 mb-4" />
                <h3 className="text-xl font-bold mb-2">Email Us</h3>
                <p className="text-white/90 mb-4">Ready to start your project? Drop us a line.</p>
                <p className="font-semibold">hello@creativestudio.com</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-xl hover:shadow-2xl transition-all duration-300 bg-gradient-to-br from-blue-600 to-cyan-600 text-white">
              <CardContent className="p-8">
                <Phone className="h-8 w-8 mb-4" />
                <h3 className="text-xl font-bold mb-2">Call Us</h3>
                <p className="text-white/90 mb-4">Prefer to talk? We'd love to hear from you.</p>
                <p className="font-semibold">+1 (555) 123-4567</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-xl hover:shadow-2xl transition-all duration-300 bg-gradient-to-br from-green-600 to-teal-600 text-white">
              <CardContent className="p-8">
                <MapPin className="h-8 w-8 mb-4" />
                <h3 className="text-xl font-bold mb-2">Visit Us</h3>
                <p className="text-white/90 mb-4">Come by our creative studio for a coffee.</p>
                <p className="font-semibold">123 Design Street<br />Creative District, NY 10001</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
