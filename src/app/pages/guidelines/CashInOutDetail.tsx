import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { fadeUp } from '../../utils/animation';
import { Wallet, ArrowLeft, ShieldCheck } from 'lucide-react';
import { fetchGuidelines, type GuidelineItem } from '../../apis/api';
import { mockGuidelines } from '../../data/mockData';
import { SEO } from '../../components/SEO';
import { Slider } from '../../components/Slider';
import { PrimarySliderWrapper, TransferSliderInWhite } from '../../components/EasyToUse';

export function CashInOutDetail() {
  const { id } = useParams<{ id: string }>();
  const { t, i18n } = useTranslation();
  const isMy = i18n.language === 'my';
  const [guide, setGuide] = useState<GuidelineItem | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const data = await fetchGuidelines('CashInOut');
      let found = data.find((g) => g.id === id) || null;
      if (!found) {
        const mock = mockGuidelines.CashInOut || [];
        const mockItem = mock.find((_, i) => `mock-${i}` === id);
        if (mockItem) {
          const idx = mock.indexOf(mockItem);
          found = {
            id: `mock-${idx}`,
            title: mockItem.title,
            titleMm: mockItem.titleMm,
            subtitle: mockItem.subtitle,
            subtitleMm: mockItem.subtitleMm,
            deepLink: '',
            status: true,
            guidelineType: 'CashInOut',
            image: mockItem.image,
            steps: mockItem.steps.map((s) => ({
              id: `mock-step-${idx}-${s.no}`,
              no: s.no,
              title: s.title,
              titleMm: s.titleMm,
              stepKey: '',
              imageUrl: s.image,
            })),
            createdAt: '',
            updatedAt: '',
          };
        }
      }
      setGuide(found);
      setLoading(false);
    }
    load();
  }, [id]);

  if (loading) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="w-full min-h-screen flex items-center justify-center"
      >
        <div className="text-center">
          <div className="w-12 h-12 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">{t('common.loading')}</p>
        </div>
      </motion.div>
    );
  }

  if (!guide) {
    const backPath = '/guideline/cash-in-out';
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="w-full min-h-screen flex items-center justify-center"
      >
        <div className="text-center max-w-md mx-auto px-4">
          <Wallet className="h-16 w-16 mx-auto mb-4" style={{ color: 'var(--primary)' }} />
          <p className="text-muted-foreground mb-6">{t('guideline.noData')}</p>
          <Link
            to={backPath}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-white font-medium transition-all duration-300 hover:scale-105"
            style={{ backgroundColor: 'var(--primary)' }}
          >
            <ArrowLeft className="h-4 w-4" />
            {t('guideline.back')}
          </Link>
        </div>
      </motion.div>
    );
  }

  const currentTitle = isMy ? guide.titleMm : guide.title;
  const currentSubtitle = isMy ? guide.subtitleMm : guide.subtitle;
  const sortedSteps = [...guide.steps].sort((a, b) => a.no - b.no);
  const sliderSteps = sortedSteps.map((s) => ({ no: s.no, text: s.title, textMm: s.titleMm, image: s.imageUrl }));

  const sliderContent = (
    <Slider title={currentTitle} titleMm={guide.titleMm} steps={sliderSteps} />
  );

  return (
    <>
      <SEO title={currentTitle} description={currentSubtitle} canonicalPath={`/guideline/cash-in-out/${id}`} />
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="w-full overflow-hidden"
      >
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="container px-5 pt-16 pb-8 mx-auto"
        >
          <div className="max-w-6xl mx-auto">
            <Link
              to="/guideline/cash-in-out"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
            >
              <ArrowLeft className="w-4 h-4" />
              {t('guideline.back')}
            </Link>
          </div>

          {/* Desktop slider */}
          <div className="hidden md:block">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="py-14"
            >
              <div className="container px-5 mx-auto">
                <div className="text-center mb-10">
                  <h2 className="text-3xl font-bold text-gray-900">{currentSubtitle}</h2>
                </div>
                <PrimarySliderWrapper>{sliderContent}</PrimarySliderWrapper>
              </div>
            </motion.div>
          </div>

          {/* Tablet slider */}
          <div className="hidden sm:block md:hidden">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="py-10"
            >
              <div className="container px-5 mx-auto">
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-bold text-gray-900">{currentTitle}</h2>
                </div>
                <TransferSliderInWhite>{sliderContent}</TransferSliderInWhite>
              </div>
            </motion.div>
          </div>

          {/* Mobile slider */}
          <div className="block sm:hidden">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="py-8 px-6"
            >
              <div className="text-center mb-6">
                <h2 className="text-lg font-bold text-gray-900">{currentTitle}</h2>
              </div>
              <TransferSliderInWhite>{sliderContent}</TransferSliderInWhite>
            </motion.div>
          </div>

          <div className="container px-5 mx-auto">
            <div className="max-w-6xl mx-auto">
              <div className="mt-8 flex items-center gap-3 px-5 py-4 rounded-[var(--radius-card)] border" style={{ borderColor: 'var(--primary-soft)', backgroundColor: 'color-mix(in srgb, var(--primary) 5%, transparent)' }}>
                <ShieldCheck className="h-5 w-5 flex-shrink-0" style={{ color: 'var(--primary)' }} />
                <p className="text-sm text-muted-foreground">{t('guideline.cashInOut.securityNote')}</p>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </>
  );
}
