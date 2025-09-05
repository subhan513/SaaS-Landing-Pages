
import { useEffect, useState } from 'react';

const Stats = () => {
  const [counters, setCounters] = useState({
    users: 0,
    companies: 0,
    countries: 0,
    uptime: 0
  });

  const finalValues = {
    users: 50000,
    companies: 2500,
    countries: 150,
    uptime: 99.9
  };

  useEffect(() => {
    const duration = 2000; // 2 seconds
    const steps = 60;
    const stepDuration = duration / steps;

    const timers = Object.keys(finalValues).map(key => {
      const finalValue = finalValues[key as keyof typeof finalValues];
      const increment = finalValue / steps;
      let currentStep = 0;

      return setInterval(() => {
        currentStep++;
        setCounters(prev => ({
          ...prev,
          [key]: Math.min(currentStep * increment, finalValue)
        }));

        if (currentStep >= steps) {
          clearInterval(timers.find(t => t === this));
        }
      }, stepDuration);
    });

    return () => timers.forEach(timer => clearInterval(timer));
  }, []);

  const stats = [
    {
      label: "Active Users",
      value: Math.floor(counters.users).toLocaleString() + "+",
      description: "Growing every day"
    },
    {
      label: "Companies",
      value: Math.floor(counters.companies).toLocaleString() + "+",
      description: "Trust our platform"
    },
    {
      label: "Countries",
      value: Math.floor(counters.countries) + "+",
      description: "Worldwide presence"
    },
    {
      label: "Uptime",
      value: counters.uptime.toFixed(1) + "%",
      description: "Reliable service"
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-blue-600 via-purple-600 to-blue-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Trusted by businesses
            <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent"> worldwide</span>
          </h2>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Join thousands of companies that have transformed their operations with our platform.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/20 transition-all duration-300">
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                  {stat.value}
                </div>
                <div className="text-xl font-semibold text-blue-100 mb-2">
                  {stat.label}
                </div>
                <div className="text-blue-200 text-sm">
                  {stat.description}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
