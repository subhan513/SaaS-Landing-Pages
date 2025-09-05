import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Bot, Send, Sparkles, FileText, Image, Code } from 'lucide-react';

const Demo = () => {
  const [activeDemo, setActiveDemo] = useState('chat');
  const [message, setMessage] = useState('');

  const demoTypes = [
    { id: 'chat', name: 'AI Chat', icon: Bot },
    { id: 'content', name: 'Content Writer', icon: FileText },
    { id: 'image', name: 'Image Generator', icon: Image },
    { id: 'code', name: 'Code Helper', icon: Code },
  ];

  return (
    <section className="py-24 bg-white dark:bg-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Experience AI in
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"> Action</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Try our AI assistant live. See how it can transform your workflow with intelligent responses and creative solutions.
          </p>
        </div>

        {/* Demo Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {demoTypes.map((demo) => (
            <Button
              key={demo.id}
              variant={activeDemo === demo.id ? 'default' : 'outline'}
              onClick={() => setActiveDemo(demo.id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-2xl transition-all duration-300 ${
                activeDemo === demo.id 
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg' 
                  : 'hover:border-blue-500 dark:hover:border-blue-400'
              }`}
            >
              <demo.icon className="h-4 w-4" />
              {demo.name}
            </Button>
          ))}
        </div>

        {/* Demo Interface */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-gray-50 dark:bg-slate-700 rounded-3xl shadow-xl border border-gray-200 dark:border-gray-600 overflow-hidden">
            <div className="bg-gradient-to-r from-blue-500 to-purple-500 px-6 py-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                  <Bot className="h-4 w-4 text-white" />
                </div>
                <span className="text-white font-medium">AI Assistant - {demoTypes.find(d => d.id === activeDemo)?.name}</span>
              </div>
            </div>

            <div className="p-8">
              {/* Chat Demo */}
              {activeDemo === 'chat' && (
                <div className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                        <Bot className="h-4 w-4 text-white" />
                      </div>
                      <div className="flex-1 bg-white dark:bg-slate-600 rounded-2xl p-4 shadow-sm">
                        <p className="text-gray-800 dark:text-gray-200">
                          Hello! I'm your AI assistant. I can help you with writing, coding, analysis, creative tasks, and much more. What would you like to work on?
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex justify-end">
                      <div className="bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl p-4 max-w-md shadow-sm">
                        <p className="text-white">
                          Can you help me write a compelling email to potential investors for my startup?
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                        <Sparkles className="h-4 w-4 text-white animate-pulse" />
                      </div>
                      <div className="flex-1 bg-white dark:bg-slate-600 rounded-2xl p-4 shadow-sm">
                        <p className="text-gray-800 dark:text-gray-200">
                          Absolutely! I'll help you craft a compelling investor email. Let me create a professional, persuasive template that highlights your startup's value proposition, traction, and funding needs...
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Type your message..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="flex-1 px-4 py-3 rounded-2xl border border-gray-300 dark:border-gray-500 bg-white dark:bg-slate-600 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 py-3 rounded-2xl">
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              )}

              {/* Content Writer Demo */}
              {activeDemo === 'content' && (
                <div className="space-y-6">
                  <div className="bg-white dark:bg-slate-600 rounded-2xl p-6 shadow-sm">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Generated Blog Post</h3>
                    <div className="space-y-3 text-gray-700 dark:text-gray-300">
                      <h4 className="text-xl font-bold text-blue-600 dark:text-blue-400">10 Ways AI is Revolutionizing Modern Business</h4>
                      <p>Artificial Intelligence is no longer a futuristic concept—it's transforming how businesses operate today. From customer service to data analysis, AI tools are helping companies...</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">✨ Generated in 3 seconds</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Other demo types would go here */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Demo;
