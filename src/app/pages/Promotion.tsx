import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router';
import { Calendar, TrendingUp, Search, ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { fetchPromotions } from '../apis/api';
import type { PromotionItem } from '../apis/api';
import { fadeUp, fadeUpLight, stagger } from '../utils/animation';
import Skeleton from '@mui/material/Skeleton';

const skeletonSx = {
  backgroundColor: 'color-mix(in srgb, var(--primary) 15%, transparent)',
  '&::after': {
    background: 'linear-gradient(90deg, transparent, color-mix(in srgb, var(--primary) 25%, transparent), transparent)'
  }
};

export function Promotion() {
  const { t, i18n } = useTranslation();
  const [promotions, setPromotions] = useState<PromotionItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadPromotions();
  }, []);

  const loadPromotions = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchPromotions();
      setPromotions(data);
    } catch {
      setError(t('promotion.failedToLoad'));
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    try {
      const [datePart] = dateString.split(' ');
      const [year, month, day] = datePart.split('-');
      const fullYear = year.length === 2 ? `20${year}` : year;
      const date = new Date(`${fullYear}-${month}-${day}`);
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      });
    } catch {
      return dateString;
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
          backgroundImage: 'url("/assets/images/promotion.png")',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-black/60 to-black/40" />
        <div className="container mx-auto px-4 py-16 md:py-24 relative z-10">
          <div className="max-w-3xl mx-auto text-center text-white">
            <TrendingUp className="h-16 w-16 mx-auto mb-6" />
            <motion.div variants={stagger}>
              <motion.h1 variants={fadeUpLight} className="text-4xl md:text-5xl font-bold mb-6">{t('nav.promotion')}</motion.h1>
              <motion.p variants={fadeUpLight} className="text-lg text-white/90">
                {t('promotion.subtitle')}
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
                    <Skeleton variant="rectangular" height={180} width="100%" animation="wave" sx={skeletonSx} />
                    <div className="p-5 space-y-3">
                      <Skeleton width={128} animation="wave" sx={skeletonSx} />
                      <Skeleton width="100%" height={40} animation="wave" sx={skeletonSx} />
                      <Skeleton variant="text" animation="wave" sx={skeletonSx} />
                      <Skeleton variant="text" animation="wave" sx={skeletonSx} />
                      <Skeleton variant="text" animation="wave" sx={skeletonSx} />
                      <Skeleton width={80} animation="wave" sx={skeletonSx} />
                    </div>
                  </div>
                ))}
              </div>
            ) : error ? (
              <div className="text-center py-12">
                <Search className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <p className="text-muted-foreground mb-4">{error}</p>
                <button
                  onClick={loadPromotions}
                  className="mt-4 px-6 py-2 rounded-lg text-white font-medium transition-all duration-300 hover:scale-105"
                  style={{ backgroundColor: 'var(--primary)' }}
                >
                  {t('promotion.tryAgain')}
                </button>
              </div>
            ) : promotions.length === 0 ? (
              <div className="text-center py-12">
                <Search className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
                <p className="text-muted-foreground">{t('promotion.noPromotions')}</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {promotions.map((item) => {
                  const title = i18n.language === 'my' && item.titleMm ? item.titleMm : item.title;
                  const desc = i18n.language === 'my' && item.shortDescriptionMm ? item.shortDescriptionMm : item.shortDescription;

                  return (
                    <div
                      key={item.id}
                      className="group flex h-full"
                    >
                      <Link
                        to={`/promotion/${item.id}`}
                        className="flex flex-col glass-card rounded-[var(--radius-card)] overflow-hidden shadow-lg transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 group w-full"
                      >
                        {item.thumbnail && (
                          <div className="relative h-48 overflow-hidden bg-muted flex-shrink-0">
                            <img
                              src={item.thumbnail}
                              alt={title}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                              onError={(e) => {
                                const target = e.target as HTMLImageElement;
                                target.style.display = 'none';
                              }}
                            />
                            {item.hot && (
                              <div className="absolute top-3 right-3 flex items-center gap-1 px-3 py-1 rounded-full bg-[var(--destructive)] text-white text-xs font-medium">
                                <TrendingUp className="h-3 w-3" />
                                {t('promotion.hot')}
                              </div>
                            )}
                          </div>
                        )}
                        <div className="p-5 flex flex-col flex-1">
                          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                            <Calendar className="h-3 w-3" />
                            <span>{formatDate(item.createdAt)}</span>
                          </div>
                          <h3 className="font-semibold text-lg mb-2 line-clamp-2 group-hover:text-[var(--primary)] transition-colors">
                            {title}
                          </h3>
                          {desc && (
                            <p className="text-sm text-muted-foreground line-clamp-3 mb-3 flex-1">
                              {desc}
                            </p>
                          )}
                          {!desc && <div className="flex-1" />}
                          <div className="flex justify-end">
                            <div className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-medium text-[var(--primary)] transition-all duration-300 hover:scale-105 bg-white shadow-sm">
                              Read more
                              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform flex-shrink-0" />
                            </div>
                          </div>
                        </div>
                      </Link>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
