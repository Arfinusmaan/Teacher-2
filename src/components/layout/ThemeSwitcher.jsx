import { Palette } from 'lucide-react';
import { useState } from 'react';
import { useTheme } from '../../hooks/useTheme';
import { ThemedIcon } from '../primitives/ThemedIcon';

export const ThemeSwitcher = () => {
  const { themes, currentTheme, changeTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [announcement, setAnnouncement] = useState('');

  const handleThemeChange = (themeName) => {
    changeTheme(themeName);
    setIsOpen(false);
    setAnnouncement(`Theme changed to ${themes[themeName].name}`);
    
    // Clear announcement after 2 seconds
    setTimeout(() => setAnnouncement(''), 2000);
  };

  return (
    <div className="relative">
      {/* Announcement for screen readers */}
      <div 
        className="sr-only" 
        aria-live="polite" 
        aria-atomic="true"
      >
        {announcement}
      </div>

      {/* Theme Panel */}
      {isOpen && (
        <div className="absolute bottom-16 right-0 bg-white rounded-xl border border-gray-200 shadow-lg p-4 min-w-48">
          <div className="text-sm font-medium text-gray-900 mb-3">
            Choose Theme Color
          </div>
          <div className="grid grid-cols-2 gap-2">
            {Object.entries(themes).map(([key, theme]) => (
              <button
                key={key}
                onClick={() => handleThemeChange(key)}
                className={`
                  flex items-center gap-2 p-2 rounded-lg text-left text-sm
                  hover:bg-gray-50 transition-colors duration-200
                  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--theme-primary)] focus-visible:ring-offset-2
                  ${currentTheme === key ? 'bg-gray-100' : ''}
                `}
                aria-pressed={currentTheme === key}
              >
                <span className="text-lg">{theme.emoji}</span>
                <span className={currentTheme === key ? 'font-medium' : ''}>
                  {theme.name}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-3 bg-white rounded-full shadow-lg border border-gray-200 hover:shadow-xl transition-all duration-200 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--theme-primary)] focus-visible:ring-offset-2"
        aria-label="Theme color switcher"
        aria-expanded={isOpen}
      >
        <ThemedIcon icon={Palette} size={24} />
      </button>
    </div>
  );
};