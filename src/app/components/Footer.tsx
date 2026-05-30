import { Link } from 'react-router';
import { Phone, Mail, MapPin } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import mytelpayLogo from '@/assets/images/mytelpay-logo.svg';

export function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="border-t border-border glass mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="mb-4">
              <img src={mytelpayLogo} alt="MytelPay" className="h-8 w-auto" />
            </div>
            <p className="text-sm text-muted-foreground">
              {t('footer.description')}
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">{t('footer.quickLinks')}</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-sm text-muted-foreground hover:text-[var(--primary)] transition-colors">
                  {t('nav.home')}
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-sm text-muted-foreground hover:text-[var(--primary)] transition-colors">
                  {t('nav.services')}
                </Link>
              </li>
              <li>
                <Link to="/download" className="text-sm text-muted-foreground hover:text-[var(--primary)] transition-colors">
                  {t('nav.downloadPage')}
                </Link>
              </li>
              <li>
                <Link to="/agents" className="text-sm text-muted-foreground hover:text-[var(--primary)] transition-colors">
                  {t('nav.findAgents')}
                </Link>
              </li>
              <li>
                <Link to="/news" className="text-sm text-muted-foreground hover:text-[var(--primary)] transition-colors">
                  {t('nav.news')}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">{t('footer.legal')}</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/privacy" className="text-sm text-muted-foreground hover:text-[var(--primary)] transition-colors">
                  {t('nav.privacy')}
                </Link>
              </li>
              <li>
                <Link to="/terms" className="text-sm text-muted-foreground hover:text-[var(--primary)] transition-colors">
                  {t('nav.terms')}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">{t('footer.contact')}</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" style={{ color: 'var(--primary)' }} />
                <span className="text-sm text-muted-foreground">
                  No. 61-63, Zoological Garden Road, Yangon, Myanmar
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 flex-shrink-0" style={{ color: 'var(--primary)' }} />
                <span className="text-sm text-muted-foreground">999 / 09688000999</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 flex-shrink-0" style={{ color: 'var(--primary)' }} />
                <span className="text-sm text-muted-foreground">mytelpay_business@mytel.com.mm</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground text-center md:text-left">
              2026 {t('footer.rights')}
            </p>
            <div className="flex items-center gap-4">
              <a
                href="http://onelink.to/mytelpay"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium hover:text-[var(--primary)] transition-colors"
              >
                {t('footer.downloadStore')}
              </a>
              <span className="text-muted-foreground">|</span>
              <a
                href="http://onelink.to/mytelpay"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium hover:text-[var(--primary)] transition-colors"
              >
                {t('footer.downloadPlay')}
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
