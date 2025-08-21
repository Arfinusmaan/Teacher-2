import { Github, Linkedin, Twitter } from 'lucide-react';
import { ThemedIcon } from '../primitives/ThemedIcon';
import { ThemeSwitcher } from './ThemeSwitcher';

export const Footer = () => {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {/* Logo & Description */}
          <div>
            <h3 className="font-display font-bold text-xl text-gray-900 mb-4">
              Quiet Precision
            </h3>
            <p className="text-gray-600 leading-[1.5] text-sm">
              Transforming learning through careful observation and intentional design.
            </p>
          </div>

          {/* Secondary Links */}
          <div>
            <h4 className="font-medium text-gray-900 mb-4">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="text-gray-600 hover:text-[var(--theme-primary)] transition-colors duration-200">
                  Teaching Philosophy PDF
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-600 hover:text-[var(--theme-primary)] transition-colors duration-200">
                  Sample Unit Plans
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-600 hover:text-[var(--theme-primary)] transition-colors duration-200">
                  Accessibility Statement
                </a>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="font-medium text-gray-900 mb-4">Connect</h4>
            <div className="flex gap-3">
              <button 
                className="p-2 rounded-lg hover:bg-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--theme-primary)] focus-visible:ring-offset-2"
                aria-label="Follow on Twitter"
              >
                <ThemedIcon icon={Twitter} size={20} />
              </button>
              <button 
                className="p-2 rounded-lg hover:bg-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--theme-primary)] focus-visible:ring-offset-2"
                aria-label="Connect on LinkedIn"
              >
                <ThemedIcon icon={Linkedin} size={20} />
              </button>
              <button 
                className="p-2 rounded-lg hover:bg-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--theme-primary)] focus-visible:ring-offset-2"
                aria-label="View on GitHub"
              >
                <ThemedIcon icon={Github} size={20} />
              </button>
            </div>
          </div>
        </div>

       

        {/* Copyright */}
        <div className="text-center text-sm text-gray-500">
          © 2025 Quiet Precision Teaching Portfolio. All rights reserved.
        </div>
      </div>

      {/* Theme Switcher - Fixed Bottom Right */}
      <div className="fixed bottom-8 right-8 z-40">
        <ThemeSwitcher />
      </div>
    </footer>
  );
};