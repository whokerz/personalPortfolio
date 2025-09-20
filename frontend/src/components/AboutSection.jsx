import React from 'react';
import { Heart, Lightbulb, Target, Zap } from 'lucide-react';

const AboutSection = ({ data }) => {
  const highlights = [
    { icon: Heart, text: "8 years at Noldor Technologies", color: "#F2C6DE" },
    { icon: Target, text: "Multiple roles mastered", color: "#C6DEF1" },
    { icon: Lightbulb, text: "Constant learning mindset", color: "#DBCDF0" },
    { icon: Zap, text: "AI & App development obsessed", color: "#C9E4DE" }
  ];

  return (
    <section id="about" className="section-padding bg-gradient-to-br from-[#FAEDCB]/30 to-[#F7D9C4]/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="section-title">About My Journey</h2>
          <p className="section-subtitle">From office assistant to AI generalist - quite the adventure!</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-6">
            <div className="glass-card p-6 rounded-2xl">
              <h3 className="text-xl font-semibold mb-4 text-gray-800">The Beginning</h3>
              <p className="text-gray-700 leading-relaxed">
                {data.mainContent}
              </p>
            </div>

            <div className="glass-card p-6 rounded-2xl">
              <h3 className="text-xl font-semibold mb-4 text-gray-800">The Journey</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                {data.journey}
              </p>
              <p className="text-gray-700 leading-relaxed">
                {data.growth}
              </p>
            </div>

            <div className="glass-card p-6 rounded-2xl">
              <h3 className="text-xl font-semibold mb-4 text-gray-800">Current Focus</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                {data.current}
              </p>
              <p className="text-gray-700 leading-relaxed">
                {data.future}
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="glass-card p-6 rounded-2xl text-center">
              <h3 className="text-2xl font-bold mb-6 text-gray-800">Journey Highlights</h3>
              <div className="grid grid-cols-2 gap-4">
                {highlights.map(({ icon: Icon, text, color }, index) => (
                  <div 
                    key={index}
                    className="highlight-card p-4 rounded-xl transition-all duration-300 hover:scale-105"
                    style={{ backgroundColor: `${color}30`, borderColor: `${color}50` }}
                  >
                    <Icon 
                      className="w-8 h-8 mx-auto mb-2"
                      style={{ color }}
                    />
                    <p className="text-sm font-medium text-gray-700 text-center">
                      {text}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="fun-facts-container">
              <h4 className="text-lg font-semibold mb-4 text-gray-800 text-center">Fun Easter Eggs 🥚</h4>
              <div className="space-y-3">
                <div className="easter-egg" title="Click me!">
                  <span>🎭</span>
                  <p>I literally collect work hats - my office has 12 different ones!</p>
                </div>
                <div className="easter-egg" title="Click me!">
                  <span>🚀</span>
                  <p>I get genuinely excited about Monday mornings (weird, I know!)</p>
                </div>
                <div className="easter-egg" title="Click me!">
                  <span>🎯</span>
                  <p>My code commits often include emoji because why not have fun?</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;