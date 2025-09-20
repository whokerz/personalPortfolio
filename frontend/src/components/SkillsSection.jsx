import React, { useState } from 'react';
import { Code, Brain, Users, FileText, Settings, MessageSquare } from 'lucide-react';

const SkillsSection = ({ data }) => {
  const [activeCategory, setActiveCategory] = useState('Development');

  const categoryIcons = {
    'Development': Code,
    'AI & Analytics': Brain,
    'Project Management': Users,
    'Microsoft Suite': FileText,
    'Business Tools': Settings,
    'Communication': MessageSquare
  };

  const categoryColors = {
    'Development': '#C9E4DE',
    'AI & Analytics': '#DBCDF0',
    'Project Management': '#F2C6DE',
    'Microsoft Suite': '#C6DEF1',
    'Business Tools': '#F7D9C4',
    'Communication': '#FAEDCB'
  };

  return (
    <section id="skills" className="section-padding bg-gradient-to-br from-[#C9E4DE]/20 to-[#DBCDF0]/20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="section-title">Skills & Expertise</h2>
          <p className="section-subtitle">A diverse toolkit built over years of exploration</p>
        </div>

        <div className="skills-container">
          {/* Category Navigation */}
          <div className="category-nav mb-8">
            <div className="flex flex-wrap justify-center gap-4">
              {Object.keys(data).map((category) => {
                const Icon = categoryIcons[category];
                const color = categoryColors[category];
                return (
                  <button
                    key={category}
                    onClick={() => setActiveCategory(category)}
                    className={`category-btn ${activeCategory === category ? 'active' : ''}`}
                    style={{
                      backgroundColor: activeCategory === category ? `${color}40` : 'transparent',
                      borderColor: `${color}60`,
                      color: activeCategory === category ? '#374151' : '#6B7280'
                    }}
                  >
                    <Icon className="w-5 h-5 mr-2" />
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Skills Display */}
          <div className="skills-grid">
            <div 
              className="glass-card p-8 rounded-2xl"
              style={{ backgroundColor: `${categoryColors[activeCategory]}20` }}
            >
              <h3 className="text-2xl font-bold mb-6 text-center text-gray-800">
                {activeCategory}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {data[activeCategory].map((skill, index) => (
                  <div
                    key={index}
                    className="skill-item"
                    style={{ 
                      backgroundColor: `${categoryColors[activeCategory]}30`,
                      borderColor: `${categoryColors[activeCategory]}50`
                    }}
                  >
                    <span className="skill-name">{skill}</span>
                    <div 
                      className="skill-glow"
                      style={{ backgroundColor: categoryColors[activeCategory] }}
                    ></div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Fun Skill Stats */}
          <div className="skill-stats mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="stat-card">
              <div className="stat-number">24+</div>
              <div className="stat-label">Unique Skills</div>
              <div className="stat-icon">🎯</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">6</div>
              <div className="stat-label">Skill Categories</div>
              <div className="stat-icon">📚</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">8</div>
              <div className="stat-label">Years Experience</div>
              <div className="stat-icon">⏰</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;