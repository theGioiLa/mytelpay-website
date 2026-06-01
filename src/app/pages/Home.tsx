import { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import {
  ArrowRight, Smartphone, Wallet, Users, Calendar, TrendingUp,
  Shield, Zap, Globe, Star, CheckCircle, Download,
  ChevronRight, ChevronLeft, Sparkles, Clock, CreditCard, Gift,
  ArrowDownToLine, Layers, Phone,
  MapPin, Headphones,
  Fingerprint, BadgeCheck, RefreshCw
} from 'lucide-react';
import { motion } from 'motion/react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import Skeleton from '@mui/material/Skeleton';
import { fadeUp, stagger, scaleIn } from '../utils/animation';
import { PromotionCarousel } from '../components/PromotionCarousel';
import { fetchLatestNews, fetchServices } from '../apis/api';
import { mockServices } from '../data/mockData';
import type { NewsItem, ServiceItem } from '../apis/api';

const SERVICE_CODE_ROUTES: Record<string, string> = {
  Transfer_money: '/services/transfer-money',
  QR_Pay: '/services/qr-pay',
  Topup: '/services/top-up',
  Games_Utility: '/services/game-utility',
  'E-Commerce': '/services/e-commerce',
  Payment_Billing: '/services/payment-billing',
};

const stats = [
  { value: '5M+', labelKey: 'home.stats.users', icon: Users },
  { value: '50K+', labelKey: 'home.stats.agents', icon: MapPin },
  { value: '100K+', labelKey: 'home.stats.merchants', icon: CreditCard },
  { value: '24/7', labelKey: 'home.stats.support', icon: Headphones },
];

interface Partner {
  name: string;
  icon: string;
}

const partners: Partner[] = [
  { name: 'KBZ Bank', icon: '/assets/images/kbz.png' },
  { name: 'CB Bank ', icon: '/assets/images/cb.png' },
  { name: 'MTB Bank', icon: '/assets/images/mtb.png' },
  { name: 'MOE', icon: '/assets/images/moe-edu.png' },
  { name: 'MOE', icon: '/assets/images/moe-electric.jpg' },
  { name: 'Mytel', icon: '/assets/images/mytel.png' },
  { name: 'MPT', icon: '/assets/images/mpt.png' },
  { name: 'TV360', icon: '/assets/images/tv360.jpg' },
  { name: 'AYA Bank', icon: '/assets/images/aya.png' },
];

const whyChooseUs = [
  {
    icon: BadgeCheck,
    titleKey: 'home.features.secure.title' as const,
    descKey: 'home.features.secure.desc' as const,
    color: 'from-emerald-500 to-teal-600',
    bgGlow: 'shadow-emerald-500/20',
  },
  {
    icon: Zap,
    titleKey: 'home.features.instant.title' as const,
    descKey: 'home.features.instant.desc' as const,
    color: 'from-violet-500 to-purple-600',
    bgGlow: 'shadow-violet-500/20',
  },
  {
    icon: Gift,
    titleKey: 'home.features.rewards.title' as const,
    descKey: 'home.features.rewards.desc' as const,
    color: 'from-amber-500 to-orange-600',
    bgGlow: 'shadow-amber-500/20',
  },
];

const onboardingSteps = [
  { icon: Download, step: 1, titleKey: 'home.steps.download', descKey: 'home.steps.downloadDesc' },
  { icon: Users, step: 2, titleKey: 'home.steps.register', descKey: 'home.steps.registerDesc' },
  { icon: Wallet, step: 3, titleKey: 'home.steps.cashin', descKey: 'home.steps.cashinDesc' },
  { icon: Sparkles, step: 4, titleKey: 'home.steps.start', descKey: 'home.steps.startDesc' },
];

function CountUp({ value }: { value: string }) {
  const num = parseInt(value.replace(/[^0-9]/g, ''));
  const suffix = value.replace(/[0-9]/g, '');
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!num) return;
    const duration = 2000;
    const steps = 30;
    const increment = num / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= num) {
        setCount(num);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [num]);

  return <>{count}{suffix}</>;
}

export function Home() {
  const { t, i18n } = useTranslation();
  const [latestNews, setLatestNews] = useState<NewsItem[]>([]);
  const [services, setServices] = useState<(ServiceItem & { show: boolean })[]>([]);
  const [loading, setLoading] = useState(true);
  const [partnerSlides, setPartnerSlides] = useState(2);
  const partnerSliderRef = useRef<Slider>(null);

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      if (w < 640) setPartnerSlides(2);
      else if (w < 1024) setPartnerSlides(3);
      else setPartnerSlides(4);
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  useEffect(() => {
    loadLatestNews();
    loadServices();
  }, []);

  const loadLatestNews = async () => {
    try {
      const data = await fetchLatestNews();
      setLatestNews(data);
    } catch {
      setLatestNews([]);
    }
  };

  const mapServices = (items: ServiceItem[]) =>
    items.map(item => ({
      ...item,
      show: !['QR_Pay', 'Games_Utility', 'E-Commerce'].includes(item.serviceCode),
    }));

  const loadServices = async () => {
    setLoading(true);
    let timedOut = false;
    const timeout = setTimeout(() => {
      timedOut = true;
      setServices(mapServices(mockServices));
      setLoading(false);
    }, 5000);
    try {
      const result = await fetchServices();
      if (!timedOut) setServices(mapServices(result));
    } catch {
      if (!timedOut) setServices([]);
    } finally {
      clearTimeout(timeout);
      if (!timedOut) setLoading(false);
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

  return (
    <div className="w-full overflow-hidden">
      {/* ───── HERO SLIDER ───── */}
      <section className="relative sm:container mx-auto min-h-[300px] md:min-h-[400px] lg:min-h-[70vh] overflow-hidden xl:mt-8">
        <div className="absolute inset-0">
          <PromotionCarousel />
        </div>
      </section>

      {/* ───── TRUSTED PARTNERS BANNER ───── */}
      <section className="relative py-14 border-y border-gray-100 bg-white">
        <div className="container mx-auto px-4">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center font-bold text-gray-400 uppercase tracking-[0.2em] mb-8"
          >
            {t('home.partners.title') || 'Trusted Partners'}
          </motion.p>
          <div
            className="relative max-w-5xl mx-auto"
            onMouseEnter={() => partnerSliderRef.current?.slickPause()}
            onMouseLeave={() => partnerSliderRef.current?.slickPlay()}
          >
            <button
              onClick={() => partnerSliderRef.current?.slickPrev()}
              className="absolute -left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white shadow-lg border border-gray-200 flex items-center justify-center text-gray-600 hover:text-[var(--primary)] hover:border-[var(--primary)]/30 transition-all hover:scale-110"
              aria-label="Previous"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <Slider
              ref={partnerSliderRef}
              dots={false}
              infinite
              speed={500}
              slidesToShow={partnerSlides}
              slidesToScroll={1}
              autoplay
              autoplaySpeed={3000}
              swipeToSlide
              arrows={false}
            >
              {partners.map((partner, index) => (
                <div key={index} className="px-2">
                  <div className="flex flex-col items-center gap-3 px-5 py-5 rounded-xl bg-gray-50 text-sm font-bold text-gray-500 transition-all duration-300 hover:bg-[var(--primary-soft)] hover:text-[var(--primary)] hover:shadow-lg hover:shadow-[var(--primary)]/10 hover:-translate-y-0.5 cursor-default border border-gray-100">
                    <img
                      src={partner.icon}
                      alt={partner.name}
                      className="w-16 h-16 object-contain rounded"
                    />
                    <span>{partner.name}</span>
                  </div>
                </div>
              ))}
            </Slider>
            <button
              onClick={() => partnerSliderRef.current?.slickNext()}
              className="absolute -right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white shadow-lg border border-gray-200 flex items-center justify-center text-gray-600 hover:text-[var(--primary)] hover:border-[var(--primary)]/30 transition-all hover:scale-110"
              aria-label="Next"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* ───── STATS ───── */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--primary)] via-[var(--primary-dark)] to-[#0B0F1A]" />
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23fff\' fill-opacity=\'1\'%3E%3Ccircle cx=\'30\' cy=\'30\' r=\'2\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }} />
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-white/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-purple-500/20 rounded-full blur-[100px]" />

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Growing Every Day
            </h2>
            <p className="text-white/70 text-lg max-w-2xl mx-auto">
              Millions trust MytelPay for their everyday financial needs
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12, duration: 0.5 }}
                className="text-center group"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-sm mb-5 group-hover:bg-white/20 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3">
                  <stat.icon className="h-7 w-7 text-white" />
                </div>
                <div className="text-4xl md:text-5xl font-bold text-white mb-1 tracking-tight">
                  {stat.value.includes('+') || stat.value.includes('/') ? (
                    <CountUp value={stat.value} />
                  ) : (
                    stat.value
                  )}
                </div>
                <div className="text-sm md:text-base text-white/70 font-medium">
                  {t(stat.labelKey)}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ───── CORE SERVICES ───── */}
      <section id="services" className="py-24 bg-gradient-to-b from-gray-50/50 to-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial="visible"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center mb-16 max-w-3xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--primary-soft)] text-[var(--primary)] text-sm font-semibold mb-6">
              <Layers className="h-4 w-4" />
              {t('home.services.subtitle') || 'All-in-One Platform'}
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              {t('home.services.title')}
            </h2>
            <p className="text-lg text-gray-500">
              {t('home.services.subtitle')}
            </p>
          </motion.div>

          <motion.div
            initial="visible"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mx-auto"
          >
            {loading ? (
              Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="bg-white rounded-2xl p-7 border border-gray-100 shadow-sm">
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
                  <div className="flex items-start gap-4">
                    <div className="flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br from-[var(--primary-soft)] to-pink-50 flex-shrink-0">
                      {service.iconUrl ? (
                        <img src={service.iconUrl} alt={service.name} className="w-7 h-7 object-contain" />
                      ) : (
                        <Wallet className="w-7 h-7 text-[var(--primary)]" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-lg mb-1 text-gray-900">
                        {service.name}
                      </h3>
                      <p className="text-sm text-gray-500 leading-relaxed line-clamp-2">
                        {service.description}
                      </p>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center flex-shrink-0 mt-1 group-hover:bg-[var(--primary-soft)] group-hover:scale-110 transition-all duration-300">
                      <ChevronRight className="h-4 w-4 text-gray-400 group-hover:text-[var(--primary)] transition-colors" />
                    </div>
                  </div>
                );
                return (
                  <motion.div
                    key={service.servicesId || index}
                    variants={fadeUp}
                  >
                    {route ? (
                      <Link
                        to={route}
                        className="group bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 hover:border-[var(--primary)]/20 block"
                      >
                        {cardInner}
                      </Link>
                    ) : (
                      <div className="group bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 hover:border-[var(--primary)]/20 cursor-pointer">
                        {cardInner}
                      </div>
                    )}
                  </motion.div>
                );
              })
            )}
          </motion.div>
        </div>
      </section>

      {/* ───── WHY CHOOSE US ───── */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-[var(--primary-soft)]/30 to-transparent" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center mb-16 max-w-3xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--primary-soft)] text-[var(--primary)] text-sm font-semibold mb-6">
              <Star className="h-4 w-4" />
              {t('home.features.badge')}
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              {t('home.categories.title')}
            </h2>
            <p className="text-lg text-gray-500">
              {t('home.categories.subtitle')}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto mb-20">
            {whyChooseUs.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="group relative bg-white rounded-2xl p-8 border border-gray-100 hover:border-transparent transition-all duration-500 hover:shadow-2xl hover:-translate-y-1 overflow-hidden"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
                <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-10 rounded-bl-full transition-opacity duration-500`} />
                <div className="relative">
                  <div className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} text-white mb-5 shadow-lg ${feature.bgGlow} group-hover:scale-110 transition-transform duration-300`}>
                    <feature.icon className="h-7 w-7" />
                  </div>
                  <h3 className="font-bold text-xl text-gray-900 mb-2 group-hover:text-[var(--primary)] transition-colors duration-300">
                    {t(feature.titleKey)}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    {t(feature.descKey)}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <div className="text-center mb-10">
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                Pay for Everything
              </h3>
              <p className="text-gray-500">
                {t('home.categories.count', { count: usageCategories.length })}
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-3 max-w-5xl mx-auto">
              {usageCategories.map((category, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: (index % 12) * 0.03 }}
                  className="group px-5 py-3 rounded-xl bg-gray-50 border border-gray-100 text-sm font-semibold text-gray-600 transition-all duration-300 hover:bg-[var(--primary-soft)] hover:text-[var(--primary)] hover:border-[var(--primary)]/20 hover:shadow-md hover:-translate-y-0.5 cursor-default"
                >
                  {category}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ───── HOW IT WORKS ───── */}
      <section className="py-24 bg-gradient-to-b from-gray-50/80 to-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--primary-soft)_0%,_transparent_70%)] opacity-60" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center mb-16 max-w-3xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--primary-soft)] text-[var(--primary)] text-sm font-semibold mb-6">
              <ArrowDownToLine className="h-4 w-4" />
              {t('home.steps.title') || 'Getting Started'}
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              {t('home.steps.title')}
            </h2>
            <p className="text-lg text-gray-500">
              {t('home.steps.subtitle')}
            </p>
          </motion.div>

          <div className="relative max-w-5xl mx-auto">
            <div className="hidden lg:block absolute top-32 left-[calc(12.5%+2rem)] right-[calc(12.5%+2rem)] h-0.5 bg-gradient-to-r from-[var(--primary)] via-purple-400 to-[var(--primary-dark)] opacity-30" />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {onboardingSteps.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15, duration: 0.5 }}
                  className="relative"
                >
                  <div className="bg-white rounded-2xl p-8 text-center h-full border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2 group relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[var(--primary-soft)]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="relative">
                      <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-[var(--primary)] to-purple-600 text-white mb-5 shadow-lg shadow-[var(--primary)]/25 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                        <item.icon className="h-7 w-7" />
                      </div>
                      <div className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-gradient-to-br from-[var(--primary-soft)] to-pink-50 text-[var(--primary)] text-base font-bold mb-4 border border-[var(--primary)]/10 shadow-sm">
                        {String(item.step).padStart(2, '0')}
                      </div>
                      <h3 className="font-bold text-lg mb-2 text-gray-900 group-hover:text-[var(--primary)] transition-colors">
                        {t(item.titleKey)}
                      </h3>
                      <p className="text-sm text-gray-500 leading-relaxed">
                        {t(item.descKey)}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="text-center mt-14"
          >
            <a
              href="https://onelink.to/mytelpayeuv2"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 px-9 py-4 rounded-xl bg-gradient-to-r from-[var(--primary)] to-[var(--primary-dark)] text-white font-bold text-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-[var(--primary)]/40 cursor-pointer"
            >
              <Smartphone className="h-5 w-5 group-hover:-translate-y-0.5 transition-transform" />
              {t('home.steps.downloadNow')}
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* ───── APP FEATURES ───── */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 text-emerald-600 text-sm font-semibold mb-6 border border-emerald-100">
                <BadgeCheck className="h-4 w-4" />
                Secure & Reliable
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 leading-tight">
                Your Money,<br />
                <span className="text-[var(--primary)]">Fully Protected</span>
              </h2>
              <p className="text-gray-500 text-lg mb-8 leading-relaxed">
                Industry-leading security measures to keep your transactions safe.
                End-to-end encryption, biometric authentication, and 24/7 monitoring.
              </p>
              <div className="space-y-4">
                {[
                  { icon: Fingerprint, label: 'Biometric & PIN Authentication', desc: 'Multi-layer security for every transaction' },
                  { icon: Shield, label: 'End-to-End Encryption', desc: 'Your data is protected at every step' },
                  { icon: RefreshCw, label: 'Real-time Fraud Monitoring', desc: 'AI-powered detection system active 24/7' },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
                    <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex-shrink-0">
                      <item.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{item.label}</p>
                      <p className="text-sm text-gray-500">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 to-teal-600/20 rounded-3xl blur-3xl" />
              <div className="relative bg-gradient-to-br from-gray-900 to-[#0B0F1A] rounded-3xl p-8 border border-white/10 shadow-2xl">
                <div className="flex items-center gap-3 mb-6">
                  <div className="flex gap-1.5">
                    {['bg-red-500', 'bg-yellow-500', 'bg-green-500'].map((c, i) => (
                      <div key={i} className={`w-3 h-3 rounded-full ${c}`} />
                    ))}
                  </div>
                  <div className="flex-1 flex justify-center">
                    <div className="px-4 py-1 rounded-full bg-white/5 text-white/50 text-xs font-medium">
                      security.mytelpay.com
                    </div>
                  </div>
                </div>
                <div className="space-y-3 font-mono text-sm">
                  {[
                    { label: 'Encryption', status: 'AES-256', color: 'text-green-400' },
                    { label: 'Auth', status: '2FA Enabled', color: 'text-green-400' },
                    { label: 'Session', status: 'Secure (HTTPS)', color: 'text-green-400' },
                    { label: 'Monitoring', status: 'Active 24/7', color: 'text-green-400' },
                    { label: 'Compliance', status: 'PCI DSS', color: 'text-emerald-300' },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
                      <span className="text-gray-400">{item.label}</span>
                      <div className="flex items-center gap-2">
                        <CheckCircle className={`h-3.5 w-3.5 ${item.color}`} />
                        <span className={`${item.color} font-semibold`}>{item.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ───── LATEST NEWS ───── */}
      <section className="py-24 bg-gray-50/60">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center mb-16 max-w-3xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--primary-soft)] text-[var(--primary)] text-sm font-semibold mb-6">
              <TrendingUp className="h-4 w-4" />
              {t('home.news.title') || 'Latest Updates'}
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              {t('home.news.title')}
            </h2>
            <p className="text-lg text-gray-500">
              {t('home.news.subtitle')}
            </p>
          </motion.div>

          {latestNews.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
                {latestNews.map((newsItem, i) => {
                  const title = i18n.language === 'my' && newsItem.titleMm ? newsItem.titleMm : newsItem.title;
                  const description = i18n.language === 'my' && newsItem.shortDescriptionMm ? newsItem.shortDescriptionMm : newsItem.shortDescription;
                  return (
                    <motion.div
                      key={newsItem.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                    >
                      <Link
                        to={`/news/${newsItem.id}`}
                        className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 block h-full border border-gray-100"
                      >
                        <div className="relative h-48 overflow-hidden">
                          {newsItem.thumbnail ? (
                            <img
                              src={newsItem.thumbnail}
                              alt={title}
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                              onError={(e) => {
                                const target = e.target as HTMLImageElement;
                                target.style.display = 'none';
                              }}
                            />
                          ) : (
                            <div className="w-full h-full bg-gradient-to-br from-[var(--primary)] to-purple-600" />
                          )}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                          {newsItem.hot && (
                            <div className="absolute top-3 left-3 flex items-center gap-1 px-3 py-1.5 rounded-full bg-red-500 text-white text-xs font-bold shadow-lg">
                              <TrendingUp className="h-3 w-3" />
                              {t('home.news.hot')}
                            </div>
                          )}
                        </div>
                        <div className="p-5">
                          <div className="flex items-center gap-2 text-xs font-semibold mb-2 text-[var(--primary)]">
                            <Calendar className="h-3.5 w-3.5" />
                            <span>{formatDate(newsItem.createdAt)}</span>
                          </div>
                          <h3 className="font-bold text-base mb-1.5 line-clamp-2 text-gray-900 group-hover:text-[var(--primary)] transition-colors">
                            {title}
                          </h3>
                          <p className="text-sm text-gray-500 line-clamp-2 leading-relaxed">
                            {description}
                          </p>
                        </div>
                      </Link>
                    </motion.div>
                  );
                })}
              </div>
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="text-center mt-12"
              >
                <Link
                  to="/news"
                  className="inline-flex items-center gap-3 px-8 py-4 rounded-xl border-2 border-gray-200 text-gray-700 font-bold text-lg transition-all duration-300 hover:border-[var(--primary)] hover:text-[var(--primary)] hover:bg-[var(--primary-soft)]/50 cursor-pointer group"
                >
                  {t('home.news.viewAll')}
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            </>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-400">{t('home.news.loading')}</p>
            </div>
          )}
        </div>
      </section>

      {/* ───── FINAL CTA ───── */}
      <section className="relative py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--primary)] via-[var(--primary-dark)] to-[#0B0F1A]" />
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'40\' height=\'40\' viewBox=\'0 0 40 40\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23fff\' fill-opacity=\'0.4\'%3E%3Ccircle cx=\'20\' cy=\'20\' r=\'1.5\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }} />
        <div className="absolute top-1/2 -left-32 w-80 h-80 bg-white/10 rounded-full blur-[120px]" />
        <div className="absolute top-1/2 -right-32 w-80 h-80 bg-purple-500/20 rounded-full blur-[120px]" />

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center text-white"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/15 backdrop-blur-sm mb-8 shadow-lg">
              <Smartphone className="h-8 w-8" />
            </div>
            <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
              {t('home.support.title')}
            </h2>
            <p className="text-lg md:text-xl text-white/80 mb-10 leading-relaxed max-w-2xl mx-auto">
              {t('home.support.subtitle')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://onelink.to/mytelpayeuv2"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-3 px-9 py-4 rounded-xl bg-white text-[var(--primary)] font-bold text-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-white/25 cursor-pointer"
              >
                <Download className="h-5 w-5 group-hover:-translate-y-0.5 transition-transform" />
                {t('home.steps.downloadNow')}
              </a>
              <a
                href="tel:999"
                className="inline-flex items-center justify-center gap-3 px-9 py-4 rounded-xl border-2 border-white/25 text-white font-bold text-lg backdrop-blur-sm bg-white/5 transition-all duration-300 hover:bg-white/15 hover:border-white/50 cursor-pointer group"
              >
                <Phone className="h-5 w-5 group-hover:-rotate-12 transition-transform" />
                {t('home.support.call')} 999
              </a>
            </div>
            <div className="mt-10 pt-8 border-t border-white/10 flex flex-wrap justify-center gap-6 text-white/50 text-sm">
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4" /> 24/7 Support
              </span>
              <span className="flex items-center gap-1.5">
                <BadgeCheck className="h-4 w-4" /> Free to Use
              </span>
              <span className="flex items-center gap-1.5">
                <Shield className="h-4 w-4" /> Licensed & Regulated
              </span>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
