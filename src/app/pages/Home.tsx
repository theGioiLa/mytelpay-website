import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Smartphone, Wallet, Users, Calendar, TrendingUp, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';
import Skeleton from '@mui/material/Skeleton';
import { fadeUp } from '../utils/animation';
import { PromotionCarousel } from '../components/PromotionCarousel';
import { fetchLatestNews, fetchServices } from '../apis/api';
import type { NewsItem, ServiceItem } from '../apis/api';

const SERVICE_CODE_ROUTES: Record<string, string> = {
  MONEY_TRANSFER: '/services/transfer-money',
  QR_PAYMENT: '/services/qr-pay',
  MOBILE_TOPUP: '/services/top-up',
  GAME_CARDS: '/services/game-utility',
  E_COMMERCE: '/services/e-commerce',
  BILL_PAYMENT: '/services/payment-billing',
};

export function Home() {
  const { t, i18n } = useTranslation();
  const [latestNews, setLatestNews] = useState<NewsItem[]>([]);
  const [services, setServices] = useState<(ServiceItem & { show: boolean })[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadLatestNews();
    loadServices();
  }, []);

  const loadLatestNews = async () => {
    const data = await fetchLatestNews();
    setLatestNews(data);
  };

  const loadServices = async () => {
    setLoading(true);
    try {
      const result = await fetchServices();
      setServices(result.map(item => ({
        ...item,
        show: !['QR_Pay', 'Games_Utility', 'E-Commerce'].includes(item.serviceCode),
      })));
    } catch {
      setServices([]);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    try {
      const [datePart] = dateString.split(' ');
      return datePart;
    } catch {
      return dateString;
    }
  };

  const usageCategories = t('home.categories.items', { returnObjects: true }) as string[];

  const stats = [
    { value: '5M+', labelKey: 'home.stats.users' },
    { value: '50K+', labelKey: 'home.stats.agents' },
    { value: '100K+', labelKey: 'home.stats.merchants' },
    { value: '24/7', labelKey: 'home.stats.support' }
  ];

  const partners = [
    'Visa/Mastercard',
    'AYA Bank',
    'KBZ Bank',
    'CB Bank',
    'MPU',
    '123 Service'
  ];

  const onboardingSteps = [
    { step: 1, titleKey: 'home.steps.download', descKey: 'home.steps.downloadDesc' },
    { step: 2, titleKey: 'home.steps.register', descKey: 'home.steps.registerDesc' },
    { step: 3, titleKey: 'home.steps.cashin', descKey: 'home.steps.cashinDesc' },
    { step: 4, titleKey: 'home.steps.start', descKey: 'home.steps.startDesc' }
  ];

  return (
    <div className="w-full">
      {/* Hero with Carousel */}
      <section className="relative">
        <div className="sm:container sm:mx-auto pb-16 md:pb-20">
          <PromotionCarousel />
        </div>
      </section>

      {/* Stats Section */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        className="bg-gradient-to-br from-[#D93079] to-[#A51F5D] py-16"
      >
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                  {stat.value}
                </div>
                <div className="text-sm md:text-base text-white/90 font-medium">
                  {t(stat.labelKey)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Download CTA */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        className="py-20"
      >
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-gray-900">
              {t('home.hero.startJourney')}
            </h2>
            <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
              {t('home.hero.subtitle')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://onelink.to/mytelpayeuv2"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 px-10 py-5 rounded-xl bg-[#D93079] text-white font-semibold text-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl"
              >
                <Smartphone className="h-6 w-6" />
                {t('home.hero.downloadApp')}
                <ArrowRight className="h-6 w-6" />
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center gap-3 px-10 py-5 rounded-xl glass-card text-gray-700 font-semibold text-lg transition-all duration-300 hover:text-[#D93079]"
              >
                {t('home.hero.exploreFeatures')}
              </a>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Core Services */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        id="services"
        className="py-24"
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              {t('home.services.title')}
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {t('home.services.subtitle')}
            </p>
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto"
          >
            {loading ? (
              Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="glass-card rounded-2xl p-8">
                  <div className="flex items-start gap-5">
                    <Skeleton variant="circular" width={56} height={56} animation="wave" />
                    <div className="space-y-3 flex-1">
                      <Skeleton width="60%" height={24} animation="wave" />
                      <Skeleton variant="text" animation="wave" />
                    </div>
                  </div>
                </div>
              ))
            ) : (
              services.filter(s => s.show).map((service, index) => {
                const route = SERVICE_CODE_ROUTES[service.serviceCode] || service.routePath;
                const cardInner = (
                  <div className="flex items-start gap-5">
                    <div className="flex items-center justify-center w-14 h-14 rounded-xl bg-pink-50 flex-shrink-0 group-hover:scale-110 transition-transform">
                      {service.iconUrl && (
                        <img src={service.iconUrl} alt={service.name} className="w-7 h-7 object-contain" />
                      )}
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-2 text-gray-900">
                        {service.name}
                      </h3>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                  </div>
                );
                return route ? (
                  <Link
                    key={service.servicesId || index}
                    to={route}
                    className="group glass-card rounded-2xl p-8 hover:shadow-2xl transition-all duration-300 cursor-pointer"
                  >
                    {cardInner}
                  </Link>
                ) : (
                  <div
                    key={service.servicesId || index}
                    className="group glass-card rounded-2xl p-8 hover:shadow-2xl transition-all duration-300 cursor-pointer"
                  >
                    {cardInner}
                  </div>
                );
              })
            )}
          </motion.div>
        </div>
      </motion.section>

      {/* Usage Categories */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        className="py-24"
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              {t('home.categories.title')}
            </h2>
            <p className="text-lg text-gray-600">
              {t('home.categories.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4 max-w-6xl mx-auto">
            {usageCategories.map((category, index) => (
              <div
                key={index}
                className="glass-card rounded-xl py-5 px-4 text-center transition-all duration-300 hover:shadow-lg hover:-translate-y-1 cursor-pointer"
              >
                <p className="text-sm font-semibold text-gray-700">
                  {category}
                </p>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Latest News */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        className="py-24"
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              {t('home.news.title')}
            </h2>
            <p className="text-lg text-gray-600">
              {t('home.news.subtitle')}
            </p>
          </div>

          {latestNews.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
                {latestNews.map((newsItem) => {
                  const title = i18n.language === 'my' && newsItem.titleMm ? newsItem.titleMm : newsItem.title;
                  const description = i18n.language === 'my' && newsItem.shortDescriptionMm ? newsItem.shortDescriptionMm : newsItem.shortDescription;
                  return (
                    <Link
                      key={newsItem.id}
                      to={`/news/${newsItem.id}`}
                      className="group glass-card rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
                    >
                      <div className="relative h-48 overflow-hidden bg-gradient-to-br from-pink-50 to-purple-50">
                        {newsItem.thumbnail ? (
                          <img
                            src={newsItem.thumbnail}
                            alt={title}
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                            onError={(e) => {
                              const target = e.target as HTMLImageElement;
                              target.style.display = 'none';
                            }}
                          />
                        ) : (
                          <div className="w-full h-full bg-gradient-to-br from-[#D93079] to-[#A51F5D]"></div>
                        )}
                        {newsItem.hot && (
                          <div className="absolute top-3 right-3 flex items-center gap-1 px-3 py-1.5 rounded-full bg-red-500 text-white text-xs font-bold shadow-lg">
                            <TrendingUp className="h-3 w-3" />
                            {t('home.news.hot')}
                          </div>
                        )}
                      </div>
                      <div className="p-6">
                        <div className="flex items-center gap-2 text-xs font-semibold mb-3 text-[#D93079]">
                          <Calendar className="h-3.5 w-3.5" />
                          <span>{formatDate(newsItem.createdAt)}</span>
                        </div>
                        <h3 className="font-bold text-lg mb-2 line-clamp-2 text-gray-900 group-hover:text-[#D93079] transition-colors">
                          {title}
                        </h3>
                        <p className="text-sm text-gray-600 line-clamp-2 leading-relaxed">
                          {description}
                        </p>
                      </div>
                    </Link>
                  );
                })}
              </div>
              <div className="text-center mt-12">
                <Link
                  to="/news"
                  className="inline-flex items-center gap-3 px-10 py-4 rounded-xl bg-[#D93079] text-white font-semibold text-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl"
                >
                  {t('home.news.viewAll')}
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </div>
            </>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500">{t('home.news.loading')}</p>
            </div>
          )}
        </div>
      </motion.section>

      {/* How to Get Started */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        className="py-24"
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              {t('home.steps.title')}
            </h2>
            <p className="text-lg text-gray-600">
              {t('home.steps.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {onboardingSteps.map((item, index) => (
              <div key={index} className="relative">
                <div className="glass-card rounded-2xl p-8 text-center h-full transition-all duration-300 hover:shadow-xl">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-[#D93079] to-[#A51F5D] text-white font-bold text-2xl mb-6 shadow-lg">
                    {item.step}
                  </div>
                  <h3 className="font-bold text-xl mb-3 text-gray-900">
                    {t(item.titleKey)}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {t(item.descKey)}
                  </p>
                </div>
                {index < onboardingSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                    <ArrowRight className="h-6 w-6 text-[#D93079]" />
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="text-center mt-16">
            <a
              href="https://onelink.to/mytelpayeuv2"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-10 py-5 rounded-xl bg-[#D93079] text-white font-semibold text-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl"
            >
              <Smartphone className="h-6 w-6" />
              {t('home.steps.downloadNow')}
            </a>
          </div>
        </div>
      </motion.section>

      {/* Trusted Partners */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        className="py-24 bg-gray-50"
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              {t('home.partners.title')}
            </h2>
            <p className="text-lg text-gray-600">
              {t('home.partners.subtitle')}
            </p>
          </div>

          <div className="flex flex-wrap justify-center items-center gap-8 max-w-4xl mx-auto">
            {partners.map((partner, index) => (
              <div
                key={index}
                className="glass-card rounded-xl px-10 py-5 min-w-[160px] text-center font-semibold text-gray-700 transition-all duration-300 hover:shadow-lg"
              >
                {partner}
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Contact CTA */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        className="py-24 bg-gradient-to-br from-[#D93079] to-[#A51F5D]"
      >
        <div className="container mx-auto px-4 text-center text-white">
          <div className="max-w-3xl mx-auto">
            <Users className="h-16 w-16 mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              {t('home.support.title')}
            </h2>
            <p className="text-lg md:text-xl text-white/95 mb-10 leading-relaxed">
              {t('home.support.subtitle')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:999"
                className="inline-flex items-center justify-center gap-3 px-10 py-5 rounded-xl glass text-[#D93079] font-semibold text-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl"
              >
                {t('home.support.call')} 999
              </a>
              <a
                href="tel:09688000999"
                className="inline-flex items-center justify-center gap-3 px-10 py-5 rounded-xl glass text-white font-semibold text-lg transition-all duration-300 hover:scale-105"
              >
                09 688 000 999
              </a>
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
