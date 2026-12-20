import { useState, useEffect, useRef } from 'react';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentPath, setCurrentPath] = useState(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const { language, setLanguage, t } = useLanguage();

  const toggleMenu = () => setIsOpen((prev) => !prev);

  useEffect(() => {
    const syncPath = () => setCurrentPath(window.location.pathname || '/');
    window.addEventListener('popstate', syncPath);
    return () => window.removeEventListener('popstate', syncPath);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const navigateTo = (path: string) => {
    window.history.pushState({}, '', path);
    window.dispatchEvent(new PopStateEvent('popstate'));
    setCurrentPath(path);
    setIsOpen(false);
  };

  const menuItems = [
    { label: t('nav.home'), href: '/' },
    { label: t('nav.about'), href: '/about' },
    { label: t('nav.music'), href: '/music' },
    { label: t('nav.gallery'), href: '/gallery' },
    { label: t('nav.weeklyProgramming'), href: '/weekly-programming' },
    { label: t('nav.rhythmsOfFatherhood'), href: '/rhythms-of-fatherhood' },
    { label: t('nav.embraceKongo'), href: '/embrace-kongo' },
    { label: t('nav.pelisaArts'), href: '/pelisa-arts-energy' },
    { label: t('nav.contact'), href: '/contact' },
  ];

  return (
    <>
      {/* Language Selector */}
      <div className="fixed top-0 left-0 z-50 p-4 sm:p-6">
        <div
          role="group"
          aria-label="Language selector"
          className="flex items-center gap-2 bg-black/20 backdrop-blur-sm rounded-lg p-2.5 sm:p-3 shadow-lg"
        >
          <button
            type="button"
            onClick={() => setLanguage('en')}
            aria-pressed={language === 'en'}
            className={`px-3 py-1 rounded transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
              language === 'en' 
                ? 'bg-white text-[#FF6700]' 
                : 'text-white hover:bg-white/10'
            }`}
            style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: language === 'en' ? '600' : '400' }}
          >
            EN
          </button>
          <button
            type="button"
            onClick={() => setLanguage('fr')}
            aria-pressed={language === 'fr'}
            className={`px-3 py-1 rounded transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
              language === 'fr' 
                ? 'bg-white text-[#FF6700]' 
                : 'text-white hover:bg-white/10'
            }`}
            style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: language === 'fr' ? '600' : '400' }}
          >
            FR
          </button>
        </div>
      </div>

      {/* Hamburger Menu Button */}
      <nav aria-label="Main navigation" className="fixed top-0 right-0 z-50 p-4 sm:p-6">
        <button
          ref={menuButtonRef}
          type="button"
          onClick={toggleMenu}
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isOpen}
          aria-controls="site-nav-overlay"
          className="p-2.5 sm:p-3 bg-black/20 backdrop-blur-sm hover:bg-black/30 rounded-lg transition-all duration-200 shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          {isOpen ? 
            <X className="h-9 w-9 sm:h-10 sm:w-10 text-white stroke-2" aria-hidden="true" /> : 
            <Menu className="h-9 w-9 sm:h-10 sm:w-10 text-white stroke-2" aria-hidden="true" />
          }
        </button>
      </nav>

      {/* Full-width menu overlay */}
      {isOpen && (
        <div 
          id="site-nav-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="fixed inset-0 z-40 bg-gradient-to-r from-[#FF6700] to-[#FFD200] flex items-center justify-center overflow-y-auto"
          onClick={toggleMenu}
        >
          <div 
            className="text-center space-y-2 sm:space-y-3 px-6 sm:px-12 py-12 my-auto w-full max-w-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {menuItems.map((item, index) => {
              const isActive = currentPath === item.href;
              return (
                <div key={item.href} className="overflow-hidden">
                  <button
                    type="button"
                    onClick={() => navigateTo(item.href)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`text-3xl sm:text-4xl md:text-5xl text-white transition-all duration-300 transform hover:scale-105 px-6 py-1 w-full text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-lg ${
                      isActive
                        ? 'underline decoration-2 underline-offset-8'
                        : 'hover:text-white/80'
                    }`}
                    style={{ 
                      fontFamily: 'Bebas Neue, sans-serif',
                      letterSpacing: '0.05em',
                      animationDelay: `${index * 0.06}s`,
                      animation: isOpen ? 'slideInUp 0.5s ease-out forwards' : 'none'
                    }}
                  >
                    {item.label}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* CSS Animation for slide-in effect */}
      <style>{`
        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(50px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </>
  );
}