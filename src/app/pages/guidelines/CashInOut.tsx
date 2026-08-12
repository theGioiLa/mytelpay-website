import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { fadeUp, stagger } from '../../utils/animation';
import {
  Wallet,
  ArrowLeft,
  ArrowRight,
  Building2,
  MapPin,
  BadgePercent,
  ShieldCheck,
  AlertCircle,
  Banknote,
  HandCoins,
  Layers,
  ChevronRight,
} from 'lucide-react';
import { fetchGuidelines } from '../../apis/api';
import config from '../../../config';
import { SEO } from '../../components/SEO';
import { GuidelineItem } from '../../../types';

const cashInOutImg = 'https://cdn.mytelpay.com.mm/website/banner/guideline.png';

const partnerBanks = [
  { name: 'KBZ Bank', logo: '/assets/images/kbz.png' },
  { name: 'CB Bank', logo: '/assets/images/cb.png' },
  { name: 'AYA Bank', logo: '/assets/images/aya.png' },
  { name: 'MTB Bank', logo: '/assets/images/mtb.png' },
];

type TabType = 'all' | 'cash-in' | 'cash-out';

export function CashInOut() {
  const { t, i18n } = useTranslation();
  const isMy = i18n.language === 'my';
  const [guidelines, setGuidelines] = useState<GuidelineItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<TabType>('all');

  useEffect(() => {
    async function load() {
      setLoading(true);
      const data = await fetchGuidelines('CashInOut');
      setGuidelines(data);
      setLoading(false);
    }
    load();
  }, []);

  const stats = [
    { icon: Building2, label: t('guideline.cashInOut.stats.supportedBanks'), value: '4+' },
    { icon: MapPin, label: t('guideline.cashInOut.stats.agentLocations'), value: '50,000+' },
    { icon: Banknote, label: t('guideline.cashInOut.stats.dailyLimit'), value: '1,000,000 MMK' },
  ];

  const guideType = (guide: GuidelineItem): 'cash-in' | 'cash-out' => {
    const title = (isMy ? guide.titleMm : guide.title).toLowerCase();
    if (title.includes('cash out') || title.includes('ငွေထုတ်') || title.includes('withdraw')) return 'cash-out';
    return 'cash-in';
  };

  const filtered = useMemo(() => {
    if (activeTab === 'all') return guidelines;
    return guidelines.filter((g) => guideType(g) === activeTab);
  }, [guidelines, activeTab]);

  const tabs: { key: TabType; label: string; icon: typeof Wallet }[] = [
    { key: 'all', label: t('guideline.cashInOut.allMethods'), icon: Layers },
    { key: 'cash-in', label: t('guideline.cashInOut.cashIn'), icon: HandCoins },
    { key: 'cash-out', label: t('guideline.cashInOut.cashOut'), icon: Banknote },
  ];

  return (
    <>
      <SEO title="Cash-in / Cash-out" description="Step-by-step guide for Cash-in and Cash-out" canonicalPath="/guideline/cash-in-out" />
      <div className="w-full">
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={fadeUp}
          className="relative overflow-hidden bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url("${cashInOutImg}")` }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[var(--primary)]/80 via-black/70 to-black/80" />
          <div className="absolute top-0 right-0 w-96 h-96 bg-[var(--primary)]/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-72 h-72 bg-[var(--accent)]/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
          <div className="container mx-auto px-4 py-16 md:py-24 relative z-10">
            <div className="max-w-3xl mx-auto text-center text-white">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5, type: 'spring' }}
                className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 mb-6"
              >
                <Wallet className="h-10 w-10" />
              </motion.div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">{t('guideline.cashInOut.pageTitle')}</h1>
              <p className="text-lg text-white/80 max-w-2xl mx-auto">
                {t('guideline.cashInOut.pageSubtitle')}
              </p>
            </div>
          </div>
        </motion.section>

        <div className="container mx-auto px-4 py-4 relative z-30">
          <Link
            to="/guideline"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t('guideline.back')}</span>
          </Link>
        </div>

        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
          className="relative z-20 -mt-12 mb-8"
        >
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto grid grid-cols-3 gap-4">
              {stats.map((stat) => (
                <motion.div
                  key={stat.label}
                  variants={fadeUp}
                  className="bg-card rounded-[var(--radius-card)] border border-border p-5 text-center shadow-[var(--shadow-md)] hover:shadow-[var(--shadow-lg)] transition-shadow"
                >
                  <stat.icon className="h-6 w-6 mx-auto mb-2" style={{ color: 'var(--primary)' }} />
                  <p className="text-xl font-bold">{stat.value}</p>
                  <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="py-8 md:py-12"
        >
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="flex items-center justify-center gap-2 mb-10">
                {tabs.map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => setActiveTab(tab.key)}
                    className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer ${
                      activeTab === tab.key
                        ? 'text-white shadow-md'
                        : 'bg-card border border-border text-muted-foreground hover:border-[var(--primary)]/30 hover:text-foreground'
                    }`}
                    style={activeTab === tab.key ? { backgroundColor: 'var(--primary)' } : {}}
                  >
                    <tab.icon className="h-4 w-4" />
                    {tab.label}
                  </button>
                ))}
              </div>

              {loading ? (
                <div className="flex justify-center py-20">
                  <div className="w-8 h-8 border-2 border-[var(--primary)] border-t-transparent rounded-full animate-spin" />
                </div>
              ) : filtered.length === 0 ? (
                <div className="text-center py-20">
                  <Banknote className="h-16 w-16 mx-auto mb-4 text-muted-foreground/40" />
                  {activeTab === 'cash-out' ? (
                    <p className="text-muted-foreground">{t('guideline.cashInOut.noCashOut')}</p>
                  ) : (
                    <p className="text-muted-foreground">{t('guideline.noData')}</p>
                  )}
                </div>
              ) : (
                <motion.div
                  variants={stagger}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch"
                >
                  {filtered.map((guide) => (
                    <motion.div key={guide.id} variants={fadeUp}>
                      <Link
                        to={`/guideline/cash-in-out/${guide.id}`}
                        className="flex flex-col h-full bg-card rounded-[var(--radius-card)] border border-border overflow-hidden transition-all duration-300 hover:shadow-[var(--shadow-md)] hover:scale-[1.02] group cursor-pointer"
                      >
                        <div className="relative bg-gradient-to-br from-muted/50 to-muted flex-shrink-0">
                          {guide.imageUrl ? (
                            <>
                              <img
                                src={guide.imageUrl}
                                alt=""
                                className="w-full h-full object-contain p-4 transition-transform duration-500 group-hover:scale-110"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-card/80 via-transparent to-transparent" />
                            </>
                          ) : (
                            <div className="flex items-center justify-center h-full">
                              <Wallet className="h-16 w-16 text-muted-foreground/30" />
                            </div>
                          )}
                          <div className="absolute top-3 right-3">
                            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-white/90 text-foreground shadow-sm backdrop-blur-sm">
                              {guide.steps.length} {t('guideline.cashInOut.stepCount')}
                              <ChevronRight className="h-3 w-3" />
                            </span>
                          </div>
                        </div>
                        <div className="flex flex-col flex-1 p-5">
                          <h3 className="font-semibold text-lg mb-1.5 group-hover:text-primary transition-colors">
                            {isMy ? guide.titleMm : guide.title}
                          </h3>
                          <p className="text-sm text-muted-foreground line-clamp-2 flex-1">{isMy ? guide.subtitleMm : guide.subtitle}</p>
                          <div className="flex items-center gap-2 mt-4 text-sm font-medium flex-shrink-0" style={{ color: 'var(--primary)' }}>
                            {t('services.learnMore')}
                            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                          </div>
                        </div>
                      </Link>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </div>
          </div>
        </motion.section>

        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="py-12 md:py-16 bg-muted/30"
        >
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl font-bold mb-8 text-center">{t('guideline.cashInOut.partners')}</h2>
              <div className="overflow-hidden">
                <motion.div
                  className="flex gap-8 items-center"
                  animate={{ x: ['0%', '-50%'] }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                >
                  {[...partnerBanks, ...partnerBanks].map((bank, i) => (
                    <div
                      key={`${bank.name}-${i}`}
                      className="flex-shrink-0 w-28 h-28 bg-card rounded-[var(--radius-card)] border border-border p-4 flex items-center justify-center hover:shadow-[var(--shadow-md)] transition-shadow"
                    >
                      <img
                        src={bank.logo}
                        alt={bank.name}
                        className="max-w-full max-h-full object-contain"
                      />
                    </div>
                  ))}
                </motion.div>
              </div>
            </div>
          </div>
        </motion.section>

        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="py-8"
        >
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div
                className="flex items-center gap-3 px-5 py-4 rounded-[var(--radius-card)] border"
                style={{ borderColor: 'var(--primary-soft)', backgroundColor: 'color-mix(in srgb, var(--primary) 5%, transparent)' }}
              >
                <ShieldCheck className="h-5 w-5 flex-shrink-0" style={{ color: 'var(--primary)' }} />
                <p className="text-sm text-muted-foreground">{t('guideline.cashInOut.securityNote')}</p>
              </div>
            </div>
          </div>
        </motion.section>

        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="py-12 md:py-16"
        >
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="bg-[var(--warning)]/10 border border-[var(--warning)]/30 rounded-[var(--radius-card)] p-6">
                <div className="flex gap-4">
                  <AlertCircle className="h-6 w-6 flex-shrink-0" style={{ color: 'var(--warning)' }} />
                  <div>
                    <h3 className="font-semibold mb-2">{t('guideline.needHelp.title')}</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      {t('guideline.needHelp.text')}
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3">
                      <a
                        href={config.appDownloadUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center px-4 py-2 rounded-lg text-sm font-medium text-white transition-all duration-300 hover:scale-105 cursor-pointer"
                        style={{ backgroundColor: 'var(--primary)' }}
                      >
                        {t('guideline.needHelp.openApp')}
                      </a>
                      <a
                        href="tel:999"
                        className="inline-flex items-center justify-center px-4 py-2 rounded-lg text-sm font-medium border border-border bg-card hover:bg-muted transition-all cursor-pointer"
                      >
                        {t('guideline.needHelp.callSupport')}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.section>
      </div>
    </>
  );
}
