import { useState } from 'react';
import { Link } from 'react-router';
import { Home, HelpCircle, FileText, Info, Shield, Newspaper, Menu as MenuIcon, X, ArrowUp } from 'lucide-react';

export function QuickAccessMenu() {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: Info, label: 'About Us', path: '/about' },
    { icon: Newspaper, label: 'News', path: '/news' },
    { icon: HelpCircle, label: 'FAQ', path: '/faq' },
    { icon: FileText, label: 'Guidelines', path: '/guideline' },
    { icon: Shield, label: 'Privacy', path: '/privacy' }
  ];

  return (
    <>
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-center">
        {isOpen && (
          <div className="absolute bottom-16 right-0 mb-2 space-y-2">
            {menuItems.map((item, index) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-3 px-4 py-3 rounded-full bg-card shadow-[var(--shadow-lg)] hover:shadow-[var(--shadow-md)] transition-all duration-300 hover:scale-105 group"
                style={{
                  animation: `slideIn 0.2s ease-out ${index * 0.05}s both`
                }}
              >
                <div className="flex items-center justify-center w-10 h-10 rounded-full transition-colors" style={{ backgroundColor: 'var(--primary-soft)' }}>
                  <item.icon className="h-5 w-5 transition-colors" style={{ color: 'var(--primary)' }} />
                </div>
                <span className="text-sm font-medium whitespace-nowrap pr-2">{item.label}</span>
              </Link>
            ))}
          </div>
        )}

        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center justify-center w-10 h-10 rounded-full shadow-[var(--shadow-lg)] transition-all duration-300 hover:scale-110 active:scale-95 mb-3"
          style={{ backgroundColor: 'var(--primary-soft)' }}
          aria-label="Scroll to top"
        >
          <ArrowUp className="h-5 w-5" style={{ color: 'var(--primary)' }} />
        </button>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center justify-center w-12 h-12 rounded-full shadow-[var(--shadow-lg)] transition-all duration-300 hover:scale-110 active:scale-95"
          style={{ backgroundColor: 'var(--primary)' }}
          aria-label="Quick access menu"
        >
          {isOpen ? (
            <X className="h-6 w-6 text-white" />
          ) : (
            <MenuIcon className="h-6 w-6 text-white" />
          )}
        </button>
      </div>

      <style>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(10px);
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
