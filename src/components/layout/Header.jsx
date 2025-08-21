import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { LinkPill } from '../primitives/LinkPill';
import { ThemedIcon } from '../primitives/ThemedIcon';

const navItems = [
  { name: 'Prelude', href: '#prelude' },
  { name: 'Cartography', href: '#cartography' },
  { name: 'Stack', href: '#stack' },
  { name: 'Rhythm', href: '#rhythm' },
  { name: 'Boardwalk', href: '#boardwalk' },
  { name: 'Studio', href: '#studio' },
  { name: 'Echoes', href: '#echoes' },
  { name: 'Invite', href: '#invite' },
];

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-white/80 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-4 sm:py-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a 
            href="#prelude" 
            className="font-display font-bold text-xl text-gray-900 hover:text-[var(--theme-primary-dark)] transition-colors duration-200"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#prelude')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Quiet Precision
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <LinkPill key={item.name} href={item.href}>
                {item.name}
              </LinkPill>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-50 transition-colors duration-200"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          >
            <ThemedIcon icon={isMenuOpen ? X : Menu} size={24} />
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pt-4 border-t border-gray-200">
            <div className="flex flex-col gap-2">
              {navItems.map((item) => (
                <LinkPill 
                  key={item.name} 
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="justify-start"
                >
                  {item.name}
                </LinkPill>
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};