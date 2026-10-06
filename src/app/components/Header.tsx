import { useState, useEffect, useRef, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router';
import { Menu, X, ChevronDown, ChevronRight, Newspaper, Megaphone, Smartphone } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { LanguageSwitcher } from './LanguageSwitcher';
import config from '../../config';
const mytelpayLogo = '/assets/images/mytelpay-logo.svg';
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from './ui/dropdown-menu';
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from './ui/collapsible';
import { fetchDigitalApplications } from '../apis/api';
import {DigitalAppItem} from '../../types';

interface NavLinkItem {
  type: 'link';
  path: string;
  labelKey: string;
  icon?: ReactNode;
  show?: boolean;
}

interface NavDropdownItem {
  type: 'dropdown';
  path: string;
  labelKey: string;
  menuClassName?: string;
  children: NavLinkItem[];
  show?: boolean;
}

type NavItem = NavLinkItem | NavDropdownItem;

const navItems: NavItem[] = [
  { type: 'link', path: '/', labelKey: 'nav.home', show: true },
  { type: 'link', path: '/services', labelKey: 'nav.services', show: true },
  {
    type: 'dropdown',
    path: '/download',
    labelKey: 'nav.downloadPage',
    show: true,
    menuClassName: 'min-w-[220px]',
    children: [
      { type: 'link', path: '/download', labelKey: 'nav.downloadPage', icon: <Smartphone className="h-5 w-5 flex-shrink-0" /> },
    ],
  },
  {
    type: 'dropdown',
    path: '/news',
    labelKey: 'nav.news',
    show: true,
    menuClassName: 'min-w-[160px]',
    children: [
      { type: 'link', path: '/news', labelKey: 'nav.news', icon: <Newspaper className="h-4 w-4" /> },
      { type: 'link', path: '/promotion', labelKey: 'nav.promotion', icon: <Megaphone className="h-4 w-4" /> },
    ],
  },
  { type: 'link', path: '/agents', labelKey: 'nav.findAgents', show: false },
  { type: 'link', path: '/careers', labelKey: 'nav.careers', show: false },
  { type: 'link', path: '/about', labelKey: 'nav.about', show: true },
];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [apps, setApps] = useState<DigitalAppItem[]>([]);
  const [showHeader, setShowHeader] = useState(true);
  const lastScrollYRef = useRef(0);
  const location = useLocation();
  const { t } = useTranslation();

  useEffect(() => {
    fetchDigitalApplications().then(setApps).catch(() => setApps([]));
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY <= 50) {
        setShowHeader(true);
      } else if (currentScrollY < lastScrollYRef.current) {
        setShowHeader(true);
      } else {
        setShowHeader(false);
      }
      lastScrollYRef.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const linkClass = (path: string) =>
    `relative px-2.5 lg:px-4 py-2 lg:py-2.5 text-xs lg:text-sm font-semibold rounded-lg transition-all whitespace-nowrap ${
      location.pathname === path
        ? 'nav-link-active text-[var(--primary)]'
        : 'text-gray-700 hover:text-[var(--primary)] hover:bg-[var(--primary-soft)]/40'
    }`;

  return (
    <header
      className={`fixed top-0 z-50 w-full glass-header shadow-sm transition-transform duration-300 ${
        showHeader ? 'translate-y-0' : '-translate-y-full'
      }`}>
      <div className="container mx-auto px-4">
        <div className="flex h-16 md:h-20 items-center justify-between">
            <Link to="/" className="flex items-center flex-shrink-0">
            <img src={mytelpayLogo} alt="MytelPay" width="160" height="40" className="h-8 md:h-10 w-auto" />
          </Link>

          <nav className="hidden md:flex items-center gap-0.5 lg:gap-1">
            {navItems.filter((item) => item.show !== false).map((item) =>
              item.type === 'link' ? (
                <Link key={item.path} to={item.path} className={linkClass(item.path)}>
                  {t(item.labelKey)}
                  {location.pathname === item.path && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-10 h-1 rounded-full bg-[var(--primary)] shadow-lg shadow-[var(--primary)]/50"></span>
                  )}
                </Link>
              ) : (
                <DropdownMenu key={item.path}>
                  <DropdownMenuTrigger className={`flex items-center gap-1 ${linkClass(item.path)} cursor-pointer`}>
                    {t(item.labelKey)}
                    <ChevronDown className="h-3.5 w-3.5" />
                    {location.pathname === item.path && (
                      <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-10 h-1 rounded-full bg-[var(--primary)] shadow-lg shadow-[var(--primary)]/50"></span>
                    )}
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="center" className={item.menuClassName}>
                    {item.path === '/download' && apps.length > 0
                      ? apps.map((app) => (
                          <DropdownMenuItem key={app.appId} asChild className="focus:bg-[var(--primary-soft)]/40 focus:text-[var(--primary)]">
                            <Link to={`/download/${app.appId}`} className="flex items-center gap-3 cursor-pointer font-medium">
                                  {app.appLogo ? (
                                  <img src={app.appLogo} alt="" width="24" height="24" loading="lazy" className="w-6 h-6 rounded object-contain" />
                                ) : (
                                  <Smartphone className="h-5 w-5 flex-shrink-0" />
                                )}
                                <span>{app.appName}</span>
                              </Link>
                            </DropdownMenuItem>
                          ))
                        : item.children.map((child) => (
                            <DropdownMenuItem key={child.path} asChild className="focus:bg-[var(--primary-soft)]/40 focus:text-[var(--primary)]">
                              <Link to={child.path} className={`cursor-pointer font-medium${child.icon ? ' gap-2' : ''}`}>
                                {child.icon}
                                <span>{t(child.labelKey)}</span>
                              </Link>
                            </DropdownMenuItem>
                          ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              )
            )}
            <div className="w-px h-8 bg-border/50 mx-2"></div>
            <LanguageSwitcher />
            <a
              href={config.appDownloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-1 lg:ml-2 px-3 lg:px-6 py-2 lg:py-2.5 rounded-lg text-xs lg:text-sm font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg shadow-md whitespace-nowrap"
              style={{ backgroundColor: 'var(--primary)', color: 'white' }}
            >
              {t('nav.download')}
            </a>
          </nav>

          <button
            className="md:hidden p-2 rounded-lg hover:bg-[var(--primary-soft)] transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X className="h-7 w-7 text-[var(--primary)]" />
            ) : (
              <Menu className="h-7 w-7 text-[var(--primary)]" />
            )}
          </button>
        </div>

        {isMenuOpen && (
          <nav className="md:hidden py-6 border-t border-border/50">
            <div className="flex flex-col space-y-2">
              {navItems.filter((item) => item.show !== false).map((item) =>
                item.type === 'link' ? (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsMenuOpen(false)}
                    className={`relative px-5 py-3.5 text-base font-semibold transition-all rounded-xl ${
                      location.pathname === item.path
                        ? 'bg-[var(--primary)] text-white shadow-lg'
                        : 'text-gray-700 hover:bg-[var(--primary-soft)] hover:text-[var(--primary)]'
                    }`}
                  >
                    {t(item.labelKey)}
                  </Link>
                ) : (
                  <Collapsible key={item.path}>
                    <CollapsibleTrigger className="group flex w-full items-center justify-between px-5 py-3.5 text-base font-semibold text-gray-700 hover:text-[var(--primary)] rounded-xl hover:bg-[var(--primary-soft)] transition-all cursor-pointer">
                      {t(item.labelKey)}
                      <ChevronRight className="h-4 w-4 transition-transform duration-200 group-data-[state=open]:rotate-90" />
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                      <div className="ml-4 mt-1 space-y-1 border-l-2 border-[var(--primary-soft)] pl-4">
                        {item.path === '/download' && apps.length > 0
                          ? apps.map((app) => (
                              <Link
                                key={app.appId}
                                to={`/download/${app.appId}`}
                                onClick={() => setIsMenuOpen(false)}
                                className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-gray-600 hover:text-[var(--primary)] hover:bg-[var(--primary-soft)] rounded-lg transition-all"
                              >
                                  {app.appLogo ? (
                                  <img src={app.appLogo} alt="" width="20" height="20" loading="lazy" className="w-5 h-5 rounded object-contain" />
                                ) : (
                                  <Smartphone className="h-5 w-5 flex-shrink-0" />
                                )}
                                <span>{app.appName}</span>
                              </Link>
                            ))
                          : item.children.map((child) => (
                              <Link
                                key={child.path}
                                to={child.path}
                                onClick={() => setIsMenuOpen(false)}
                                className={`flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-all ${
                                  location.pathname === child.path
                                    ? 'bg-[var(--primary)] text-white shadow'
                                    : 'text-gray-600 hover:bg-[var(--primary-soft)] hover:text-[var(--primary)]'
                                }`}
                              >
                                {child.icon}
                                <span>{t(child.labelKey)}</span>
                              </Link>
                            ))}
                      </div>
                    </CollapsibleContent>
                  </Collapsible>
                )
              )}
              <div className="h-px bg-border my-3"></div>
              <div className="px-5 py-2">
                <LanguageSwitcher />
              </div>
              <a
                href={config.appDownloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mx-5 px-5 py-3.5 rounded-xl text-base font-semibold text-center transition-all shadow-md"
                style={{ backgroundColor: 'var(--primary)', color: 'white' }}
              >
                {t('nav.download')}
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
