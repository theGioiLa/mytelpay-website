import { Link } from 'react-router';
import { type LucideIcon, Phone, Mail, MapPin } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { TelegramLogo, ViberLogo, TELEGRAM_URL, VIBER_URL } from './CommunitySection';
import config from '../../config';
const mytelpayLogo = '/assets/images/mytelpay-logo.svg';

type LinkItem = {
  to: string;
  labelKey: string;
};

type ContactItem = {
  Icon: LucideIcon;
  text: string;
  isStart?: boolean;
};

const quickLinks: (LinkItem & { show: boolean })[] = [
  { to: '/', labelKey: 'nav.home', show: true },
  { to: '/services', labelKey: 'nav.services', show: true },
  { to: '/download', labelKey: 'nav.downloadPage', show: true },
  { to: '/agents', labelKey: 'nav.findAgents', show: false },
  { to: '/news', labelKey: 'nav.news', show: true },
  { to: '/careers', labelKey: 'nav.careers', show: true },
];

const legalLinks: LinkItem[] = [
  { to: '/privacy', labelKey: 'nav.privacy' },
  { to: '/terms', labelKey: 'nav.terms' },
];

const contactItems: ContactItem[] = [
  { Icon: MapPin, text: `${config.address.streetAddress}, ${config.address.addressRegion}, ${config.address.addressCountry}`, isStart: true },
  { Icon: Phone, text: config.contactPoint.telephone },
  { Icon: Mail, text: config.contactPoint.mail },
];

const linkClass = 'text-sm text-muted-foreground hover:text-[var(--primary)] transition-colors';

export function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="border-t border-border glass mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="mb-4">
              <img src={mytelpayLogo} alt="MytelPay" width="160" height="32" className="h-8 w-auto" />
            </div>
            <h2 className='text-primary mb-4 italic'>Pay it your way.</h2>
            <p className="text-sm text-muted-foreground">
              {t('footer.description')}
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">{t('footer.quickLinks')}</h3>
            <ul className="space-y-2">
              {quickLinks.filter(link => link.show).map(link => (
                <li key={link.to}>
                  <Link to={link.to} className={linkClass}>
                    {t(link.labelKey)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">{t('footer.legal')}</h3>
            <ul className="space-y-2">
              {legalLinks.map(link => (
                <li key={link.to}>
                  <Link to={link.to} className={linkClass}>
                    {t(link.labelKey)}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex justify-center md:justify-start">
              <div className="bg-black/5 dark:bg-white/5 backdrop-blur-sm rounded-xl p-2.5 inline-flex items-center gap-3 hover:bg-black/10 dark:hover:bg-white/10 transition-colors">
                <img src="/assets/images/mytelpayv2_qr.jpg" alt="Download MytelPay" width="96" height="96" loading="lazy" decoding="async" className="h-24 w-24 object-contain" />
                <div>
                  <p className="text-xs md:text-sm font-medium">Download Now</p>
                  <p className="text-[10px] md:text-xs text-muted-foreground">Scan QR code</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">{t('footer.contact')}</h3>
            <ul className="space-y-3">
              {contactItems.map((item, idx) => (
                <li key={idx} className={`flex ${item.isStart ? 'items-start' : 'items-center'} gap-2`}>
                  <item.Icon className="h-4 w-4 flex-shrink-0" style={{ color: 'var(--primary)' }} />
                  <span className="text-sm text-muted-foreground">{item.text}</span>
                </li>
              ))}
              <li className="pt-1">
                <a
                  href={TELEGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-[#229ED9] transition-colors"
                >
                  <TelegramLogo size={20} />
                  Telegram Channel
                </a>
              </li>
              <li>
                <a
                  href={VIBER_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-[#7360F2] transition-colors"
                >
                  <ViberLogo size={20}/>
                  Viber Community
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground text-center md:text-left">
              2026 {t('footer.rights')}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}