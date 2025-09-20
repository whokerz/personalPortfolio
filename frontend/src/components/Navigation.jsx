import React from 'react';
import { Home, User, Wrench, GraduationCap, MessageCircle } from 'lucide-react';

const Navigation = ({ activeSection, scrollToSection }) => {
  const navItems = [
    { id: 'hero', icon: Home, label: 'Home' },
    { id: 'about', icon: User, label: 'About' },
    { id: 'skills', icon: Wrench, label: 'Skills' },
    { id: 'education', icon: GraduationCap, label: 'Education' },
    { id: 'contact', icon: MessageCircle, label: 'Contact' }
  ];

  return (
    <nav className="fixed right-6 top-1/2 transform -translate-y-1/2 z-50">
      <div className="glass-nav flex flex-col space-y-4 p-4 rounded-2xl">
        {navItems.map(({ id, icon: Icon, label }) => (
          <button
            key={id}
            onClick={() => scrollToSection(id)}
            className={`nav-dot group relative ${
              activeSection === id ? 'active' : ''
            }`}
            aria-label={label}
          >
            <Icon className="w-5 h-5" />
            <span className="nav-tooltip absolute right-full mr-3 top-1/2 transform -translate-y-1/2 bg-black text-white px-2 py-1 rounded text-sm opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
              {label}
            </span>
          </button>
        ))}
      </div>
    </nav>
  );
};

export default Navigation;