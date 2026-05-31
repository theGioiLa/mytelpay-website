import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import { ArrowRight, Loader2, LayoutDashboard } from 'lucide-react';
import { fetchServices } from '../apis/api';
import type { ServiceItem as ServiceItemBase } from '../apis/api';
import { fadeUp, fadeUpLight, stagger } from '../utils/animation';
import Skeleton from '@mui/material/Skeleton';

interface ServiceItem extends ServiceItemBase {
  show: boolean;
}

const SERVICE_CODE_ROUTES: Record<string, string> = {
  MONEY_TRANSFER: '/services/transfer-money',
  QR_PAYMENT: '/services/qr-pay',
  MOBILE_TOPUP: '/services/top-up',
  GAME_CARDS: '/services/game-utility',
  E_COMMERCE: '/services/e-commerce',
  BILL_PAYMENT: '/services/payment-billing',
};

const skeletonSx = {
  backgroundColor: 'color-mix(in srgb, var(--primary) 15%, transparent)',
  '&::after': {
    background: 'linear-gradient(90deg, transparent, color-mix(in srgb, var(--primary) 25%, transparent), transparent)'
  }
};

export function Services() {
  const { t } = useTranslation();
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadServices();
  }, []);

  const loadServices = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetchServices();
      if (result.length === 0) {
        setError(t('services.noServices'));
      } else {
        setServices(result.map(item => ({
          ...item,
          show: !['QR_Pay', 'Games_Utility', 'E-Commerce'].includes(item.serviceCode),
        })));
      }
    } catch {
      setError(t('services.failedToLoad'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        variants={fadeUp}
        className="relative overflow-hidden bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url("/assets/images/services.png")',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-black/60 to-black/40" />
        <div className="container mx-auto px-4 py-16 md:py-24 relative z-10">
          <div className="max-w-3xl mx-auto text-center text-white">
            <LayoutDashboard className="h-16 w-16 mx-auto mb-6" />
            <motion.div variants={stagger}>
              <motion.h1 variants={fadeUpLight} className="text-4xl md:text-5xl font-bold mb-6">
                {t('services.title')}
              </motion.h1>
              <motion.p variants={fadeUpLight} className="text-lg text-white/90">
                {t('services.subtitle')}
              </motion.p>
            </motion.div>
          </div>
        </div>
      </motion.div>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="glass-card rounded-[var(--radius-card)] overflow-hidden">
                    <div className="p-8 space-y-6 flex flex-col items-center">
                      <Skeleton variant="circular" width={80} height={80} animation="wave" sx={skeletonSx} />
                      <div className="space-y-3 w-full text-center">
                        <Skeleton width="60%" height={28} animation="wave" sx={skeletonSx} className="mx-auto" />
                        <Skeleton variant="text" animation="wave" sx={skeletonSx} />
                        <Skeleton variant="text" animation="wave" sx={skeletonSx} />
                      </div>
                      <Skeleton width={120} height={44} animation="wave" sx={{ ...skeletonSx, borderRadius: '12px' }} />
                    </div>
                  </div>
                ))}
              </div>
            ) : error ? (
              <div className="text-center py-12">
                <Loader2 className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <p className="text-muted-foreground mb-4">{error}</p>
                <button
                  onClick={loadServices}
                  className="mt-4 px-6 py-2 rounded-lg text-white font-medium transition-all duration-300 hover:scale-105"
                  style={{ backgroundColor: 'var(--primary)' }}
                >
                  {t('services.tryAgain')}
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                {services.filter(s => s.show).map((service) => (
                  <div
                    key={service.servicesId}
                    className="group glass-card rounded-[var(--radius-card)] overflow-hidden p-8 hover:shadow-[var(--shadow-md)] hover:scale-105 transition-all duration-300"
                  >
                    <div className="flex flex-col items-center text-center space-y-6">
                      {service.iconUrl && (
                        <div
                          className="w-20 h-20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform"
                          style={{ backgroundColor: 'var(--primary-soft)' }}
                        >
                          <img
                            src={service.iconUrl}
                            alt={service.name}
                            className="w-12 h-12 object-contain"
                            onError={(e) => {
                              const target = e.target as HTMLImageElement;
                              target.style.display = 'none';
                            }}
                          />
                        </div>
                      )}
                      <div>
                        <h3 className="font-bold text-xl mb-3" style={{ color: 'var(--foreground)' }}>
                          {service.name}
                        </h3>
                        <p className="text-muted-foreground leading-relaxed">
                          {service.description}
                        </p>
                      </div>
                      <Link
                        to={SERVICE_CODE_ROUTES[service.serviceCode] || service.routePath}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white font-semibold transition-all duration-300 hover:scale-105"
                        style={{ backgroundColor: 'var(--primary)' }}
                      >
                        {t('services.learnMore')}
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="py-20" style={{ backgroundColor: 'var(--muted)' }}>
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6" style={{ color: 'var(--foreground)' }}>
            {t('services.ctaTitle')}
          </h2>
          <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto">
            {t('services.ctaSubtitle')}
          </p>
          <a
            href="https://onelink.to/mytelpayeuv2"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-10 py-5 rounded-xl text-white font-semibold text-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl"
            style={{ backgroundColor: 'var(--primary)' }}
          >
            {t('services.ctaButton')}
            <ArrowRight className="h-6 w-6" />
          </a>
        </div>
      </section>
    </div>
  );
}
