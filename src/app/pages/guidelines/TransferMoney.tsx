import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, ArrowRight, Send, ShieldCheck, Gauge, Smartphone } from 'lucide-react';
import { motion } from 'motion/react';
import { fadeUp } from '../../utils/animation';
import { PrimarySliderWrapper, TransferSliderInWhite, TabBar, SlideContainer } from '../../components/EasyToUse';
import { Slider } from '../../components/Slider';
import { SEO } from '../../components/SEO';
import { fetchGuidelines, type GuidelineItem } from '../../apis/api';
import { mockGuidelines } from '../../data/mockData';
const transferHero = 'https://cdn.mytelpay.com.mm/website/banner/transfer-money.jpeg';
const transferFeature = '/assets/images/transfer-money-1.png';

export function TransferMoney() {
  const { t, i18n } = useTranslation();
  const isMy = i18n.language === 'my';
  const location = useLocation();
  const isGuidelineContext = location.pathname.startsWith('/guideline');
  const [guidelines, setGuidelines] = useState<GuidelineItem[]>([]);
  const [usageTab, setUsageTab] = useState('');
  const [direction, setDirection] = useState<'left' | 'right'>('right');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {

      const data = await fetchGuidelines('TransferMoney');
      if (data.length > 0) {
        setGuidelines(data);
      } else {
        const mock = mockGuidelines.TransferMoney || [];
        setGuidelines(mock.map((m, i) => ({
          id: `mock-${i}`,
          title: m.title,
          titleMm: m.titleMm,
          subtitle: m.subtitle,
          subtitleMm: m.subtitleMm,
          deepLink: '',
          status: true,
          guidelineType: 'TransferMoney',
          image: m.image,
          steps: m.steps.map((s) => ({
            id: `mock-step-${i}-${s.no}`,
            no: s.no,
            title: s.title,
            titleMm: s.titleMm,
            stepKey: '',
              imageUrl: s.image,
          })),
          createdAt: '',
          updatedAt: '',
        })));
      }
      setLoading(false);
    }
    load();
  }, []);

  const usageTabs = guidelines.map(g => ({ key: g.id, label: isMy ? g.titleMm : g.title }));
  const currentGuideline = guidelines.find(g => g.id === usageTab) ?? guidelines[0] ?? null;

  useEffect(() => {
    if (guidelines.length > 0 && !usageTab) {
      setUsageTab(guidelines[0].id);
    }
  }, [guidelines, usageTab]);

  const handleUsageChange = (key: string) => {
    const fromIdx = usageTabs.findIndex(t => t.key === usageTab);
    const toIdx = usageTabs.findIndex(t => t.key === key);
    setDirection(toIdx > fromIdx ? 'right' : 'left');
    setUsageTab(key);
  };

  const svcTabBar = <TabBar tabs={[{ key: 'TRANSFER', label: 'Transfer' }]} active="TRANSFER" onChange={() => {}} />;

  const usageTabBar = guidelines.length > 0 ? (
    <TabBar tabs={usageTabs} active={usageTab} onChange={handleUsageChange} />
  ) : null;

  const slider = currentGuideline ? (
    <SlideContainer activeKey={currentGuideline.id} direction={direction}>
      <Slider
        title={currentGuideline.subtitle}
        titleMm={currentGuideline.subtitleMm}
        steps={currentGuideline.steps.map(s => ({
          no: s.no,
          text: s.title,
          textMm: s.titleMm,
          image: s.imageUrl || currentGuideline.image,
        }))}
      />
    </SlideContainer>
  ) : null;

  const advantages = [
    { icon: Gauge, label: t('transferMoney.quickTransfer') },
    { icon: Smartphone, label: t('transferMoney.easyOperation') },
    { icon: ShieldCheck, label: t('transferMoney.simpleProcess') },
    { icon: Send, label: t('transferMoney.phoneTransfer') },
  ];

  return (
    <>
    <SEO title="Money Transfer" description="Send and receive money instantly with MytelPay..." canonicalPath="/services/transfer-money" />
    <motion.div
      initial="hidden"
      animate="visible"
      variants={fadeUp}
      className="w-full overflow-hidden"
    >
      {/* Desktop Layout */}
      <div className="hidden md:block">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="relative"
        >
          <img src={transferHero} alt="Transfer money" className="w-full" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-8 md:p-12 text-white">
            <div className="inline-block px-4 py-1.5 mb-3 text-xs font-semibold tracking-wider uppercase bg-white/20 backdrop-blur-sm rounded-full">
              {t('transferMoney.heroTitle')}
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{t('transferMoney.heroTitle')}</h2>
          </div>
        </motion.div>

        {isGuidelineContext && (
          <div className="container px-5 py-4 mx-auto">
            <Link
              to="/guideline"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{t('guideline.back')}</span>
            </Link>
          </div>
        )}

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="container px-5 pt-16 pb-8 mx-auto"
        >
          <div className="text-center max-w-2xl mx-auto mb-4">
            <span className="inline-block px-4 py-1 mb-4 text-sm font-semibold text-primary bg-primary/10 rounded-full">{t('transferMoney.title')}</span>
            <h2 className="text-3xl font-bold text-gray-900">{t('transferMoney.title')}</h2>
            <p className="mt-4 text-lg text-gray-600 leading-relaxed">{t('transferMoney.description')}</p>
          </div>

          <div className="flex pt-6 space-x-16 items-center">
            <div className="flex-none relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-blue-200/50 rounded-2xl blur-xl" />
              <img src={transferFeature} className="relative w-80 rounded-2xl shadow-lg" alt="" />
            </div>
            <div className="flex-1 space-y-10">
              <div className="flex items-start space-x-5">
                <div className="flex-none w-12 h-12 flex items-center justify-center bg-gradient-to-br from-primary to-rose-500 rounded-xl shadow-lg shadow-primary/30">
                  <Send className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">{t('transferMoney.whyMytelpay')}</h3>
                  <p className="mt-2 text-gray-600 leading-relaxed">{t('transferMoney.whyMytelpayDesc')}</p>
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{t('transferMoney.advantages')}</h3>
                <div className="grid grid-cols-2 gap-4">
                  {advantages.map((adv, i) => (
                    <div key={i} className="flex items-center space-x-3 p-4 bg-gray-50 rounded-xl hover:bg-primary/5 transition-colors duration-300">
                      <div className="flex-none w-10 h-10 flex items-center justify-center bg-white rounded-lg shadow-sm">
                        <adv.icon className="w-5 h-5 text-primary" />
                      </div>
                      <span className="text-sm font-medium text-gray-700">{adv.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* <div className="py-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">{t('transferMoney.videoTitle')}</h2>
            <div className="relative w-full max-w-3xl mx-auto" style={{ aspectRatio: '16 / 9' }}>
              <iframe
                src="https://www.youtube.com/embed/40vhPDTqG3I"
                title={t('transferMoney.videoTitle')}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full rounded-2xl shadow-lg"
              />
            </div>
          </div> */}


          {guidelines.length > 0 && (
            <div className="pt-5">
              {svcTabBar}
              <h2 className="pt-7 text-2xl font-bold text-center text-primary">
                Instructions for transfer money in MytelPay
              </h2>
              <div className="py-2">
                <div className="px-12 pt-6">{usageTabBar}</div>
                {loading ? (
                  <div className="flex justify-center py-20">
                    <div className="w-8 h-8 border-2 border-[var(--primary)] border-t-transparent rounded-full animate-spin" />
                  </div>
                ) : (
                  <PrimarySliderWrapper>{slider}</PrimarySliderWrapper>
                )}
              </div>
            </div>
          )}

          <Link to="/terms" className="group block">
            <div className="flex justify-between items-center p-6 bg-gradient-to-r from-primary/5 to-orange-50 border-2 border-primary/20 rounded-2xl hover:border-primary/40 hover:shadow-lg transition-all duration-300">
              <p className="text-lg font-semibold text-gray-800 group-hover:text-primary transition-colors duration-300">
                {t('transferMoney.feeDetail')}
              </p>
              <div className="flex-none w-12 h-12 flex items-center justify-center bg-white rounded-full shadow-md group-hover:shadow-lg group-hover:-translate-y-0.5 transition-all duration-300">
                <ArrowRight className="w-6 h-6 text-primary group-hover:translate-x-1 transition-transform duration-300" />
              </div>
            </div>
          </Link>
        </motion.div>
      </div>

      {/* Tablet sm Layout */}
      <div className="hidden sm:block md:hidden">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="relative"
        >
          <img src={transferHero} alt="Transfer money" className="w-full" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-6 text-white">
            <div className="inline-block px-3 py-1 mb-2 text-xs font-semibold tracking-wider uppercase bg-white/20 backdrop-blur-sm rounded-full">
              {t('transferMoney.heroTitle')}
            </div>
            <h2 className="text-2xl font-bold mb-3">{t('transferMoney.heroTitle')}</h2>
          </div>
        </motion.div>

        {isGuidelineContext && (
          <div className="container px-5 py-4 mx-auto">
            <Link
              to="/guideline"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="text-sm">{t('guideline.back')}</span>
            </Link>
          </div>
        )}

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="container px-5 pt-10 mx-auto"
        >
          <div className="text-center mb-4">
            <span className="inline-block px-4 py-1 mb-3 text-sm font-semibold text-primary bg-primary/10 rounded-full">{t('transferMoney.title')}</span>
            <h2 className="text-2xl font-bold text-gray-900">{t('transferMoney.title')}</h2>
            <p className="mt-3 text-base text-gray-600">{t('transferMoney.description')}</p>
          </div>

          <div className="container flex space-x-4 mt-6">
            <div className="flex-none relative">
              <div className="absolute -inset-2 bg-gradient-to-r from-primary/20 to-blue-200/50 rounded-2xl blur-md" />
              <img src={transferFeature} className="relative w-44 h-56 object-cover rounded-xl shadow-md" alt="" />
            </div>
            <div className="flex-1 space-y-5">
              <div className="flex items-start space-x-3">
                <div className="flex-none w-10 h-10 flex items-center justify-center bg-gradient-to-br from-primary to-rose-500 rounded-lg shadow-md shadow-primary/20">
                  <Send className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-gray-900">{t('transferMoney.whyMytelpay')}</h3>
                  <p className="mt-1 text-sm text-gray-600">{t('transferMoney.whyMytelpayDesc')}</p>
                </div>
              </div>
              <div>
                <h3 className="text-base font-bold text-gray-900 mb-3">{t('transferMoney.advantages')}</h3>
                <div className="space-y-2">
                  {advantages.map((adv, i) => (
                    <div key={i} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-xl">
                      <div className="flex-none w-8 h-8 flex items-center justify-center bg-white rounded-lg shadow-sm">
                        <adv.icon className="w-4 h-4 text-primary" />
                      </div>
                      <span className="text-sm font-medium text-gray-700">{adv.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>


          {guidelines.length > 0 && (
            <div className="flex flex-col items-center">
              <div className="w-full max-w-[700px]">
                <div className="pt-5">{svcTabBar}</div>
                <h2 className="pt-7 text-lg font-bold text-center text-primary">
                  Instructions for transfer money in MytelPay
                </h2>
                <div className="py-2">
                  <div className="px-6 pt-2">{usageTabBar}</div>
                  {loading ? (
                    <div className="flex justify-center py-20">
                      <div className="w-8 h-8 border-2 border-[var(--primary)] border-t-transparent rounded-full animate-spin" />
                    </div>
                  ) : (
                    <TransferSliderInWhite>{slider}</TransferSliderInWhite>
                  )}
                </div>
              </div>
            </div>
          )}

          <div className="py-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4 text-center">{t('transferMoney.videoTitle')}</h2>
            <div className="relative w-full max-w-2xl mx-auto" style={{ aspectRatio: '16 / 9' }}>
              <iframe
                src="https://www.youtube.com/embed/40vhPDTqG3I"
                title={t('transferMoney.videoTitle')}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full rounded-xl shadow-md"
              />
            </div>
          </div>

          <Link to="/terms" className="group block pb-8">
            <div className="flex justify-between items-center p-5 bg-gradient-to-r from-primary/5 to-orange-50 border-2 border-primary/20 rounded-xl hover:border-primary/40 hover:shadow-md transition-all duration-300">
              <p className="text-sm font-semibold text-gray-800 group-hover:text-primary transition-colors duration-300">
                {t('transferMoney.feeDetail')}
              </p>
              <div className="flex-none w-10 h-10 flex items-center justify-center bg-white rounded-full shadow-sm">
                <ArrowRight className="w-5 h-5 text-primary group-hover:translate-x-1 transition-transform duration-300" />
              </div>
            </div>
          </Link>
        </motion.div>
      </div>

      {/* Mobile xs Layout */}
      <div className="block sm:hidden">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="relative"
        >
          <img src={transferHero} alt="Transfer money" className="w-full" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-5 text-white">
            <div className="inline-block px-3 py-1 mb-2 text-xs font-semibold tracking-wider uppercase bg-white/20 backdrop-blur-sm rounded-full">
              {t('transferMoney.heroTitle')}
            </div>
            <p className="text-xl font-bold mb-3">{t('transferMoney.heroTitle')}</p>
          </div>
        </motion.div>

        {isGuidelineContext && (
          <div className="container px-5 py-4 mx-auto">
            <Link
              to="/guideline"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="text-sm">{t('guideline.back')}</span>
            </Link>
          </div>
        )}

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="container px-5 pt-8 mx-auto"
        >
          <div className="text-center mb-4">
            <span className="inline-block px-3 py-0.5 mb-2 text-xs font-semibold text-primary bg-primary/10 rounded-full">{t('transferMoney.title')}</span>
            <h2 className="text-xl font-bold text-gray-900">{t('transferMoney.title')}</h2>
            <p className="mt-2 text-sm text-gray-600">{t('transferMoney.description')}</p>
          </div>

          <div className="mt-6">
            <div className="flex justify-center mb-6">
              <div className="relative">
                <div className="absolute -inset-2 bg-gradient-to-r from-primary/20 to-blue-200/50 rounded-2xl blur-md" />
                <img src={transferFeature} className="relative w-48 rounded-xl shadow-md" alt="" />
              </div>
            </div>
            <div className="space-y-5">
              <div className="flex items-start space-x-3">
                <div className="flex-none w-10 h-10 flex items-center justify-center bg-gradient-to-br from-primary to-rose-500 rounded-lg shadow-md shadow-primary/20">
                  <Send className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-900">{t('transferMoney.whyMytelpay')}</h3>
                  <p className="mt-1 text-xs text-gray-600">{t('transferMoney.whyMytelpayDesc')}</p>
                </div>
              </div>
              <div>
                <h3 className="text-sm font-bold text-gray-900 mb-3">{t('transferMoney.advantages')}</h3>
                <div className="space-y-2">
                  {advantages.map((adv, i) => (
                    <div key={i} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-xl">
                      <div className="flex-none w-8 h-8 flex items-center justify-center bg-white rounded-lg shadow-sm">
                        <adv.icon className="w-4 h-4 text-primary" />
                      </div>
                      <span className="text-xs font-medium text-gray-700">{adv.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>


          {guidelines.length > 0 && (
            <div className="space-y-4">
              {svcTabBar}
              <h2 className="text-lg font-bold text-center text-primary">
                Instructions for transfer money in MytelPay
              </h2>
              <div className="pt-2">{usageTabBar}</div>
              {loading ? (
                <div className="flex justify-center py-20">
                  <div className="w-8 h-8 border-2 border-[var(--primary)] border-t-transparent rounded-full animate-spin" />
                </div>
              ) : (
                <TransferSliderInWhite>{slider}</TransferSliderInWhite>
              )}
            </div>
          )}

          <div className="py-8">
            <h2 className="text-lg font-bold text-gray-900 mb-4 text-center">{t('transferMoney.videoTitle')}</h2>
            <div className="relative w-full mx-auto" style={{ aspectRatio: '16 / 9' }}>
              <iframe
                src="https://www.youtube.com/embed/40vhPDTqG3I"
                title={t('transferMoney.videoTitle')}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full rounded-xl shadow-md"
              />
            </div>
          </div>

          <Link to="/terms" className="group block pb-8">
            <div className="flex justify-between items-center p-4 bg-gradient-to-r from-primary/5 to-orange-50 border-2 border-primary/20 rounded-xl hover:border-primary/40 transition-all duration-300">
              <p className="text-xs font-semibold text-gray-800 group-hover:text-primary transition-colors duration-300">
                {t('transferMoney.feeDetail')}
              </p>
              <div className="flex-none w-8 h-8 flex items-center justify-center bg-white rounded-full shadow-sm">
                <ArrowRight className="w-4 h-4 text-primary" />
              </div>
            </div>
          </Link>
        </motion.div>
      </div>
    </motion.div>
    </>
  );
}
