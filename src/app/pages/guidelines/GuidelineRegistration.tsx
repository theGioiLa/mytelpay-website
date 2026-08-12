import { useState, useEffect } from 'react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { fadeUp } from '../../utils/animation';
import { ArrowLeft, UserPlus } from 'lucide-react';
import { Slider } from '../../components/Slider';
import { PrimarySliderWrapper, TransferSliderInWhite } from '../../components/EasyToUse';
import { SEO } from '../../components/SEO';
import { fetchGuidelines, fetchInstruction, type GuidelineItem } from '../../apis/api';
import { mockGuidelines } from '../../data/mockData';

const guidelineImg = 'https://cdn.mytelpay.com.mm/website/banner/guideline.png';

export function GuidelineRegistration() {
  const { t, i18n } = useTranslation();
  const isMy = i18n.language === 'my';

  const [guidelines, setGuidelines] = useState<GuidelineItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const data = await fetchGuidelines("Instruction")
      if (data.length > 0) {
        setGuidelines(data);
      } else {
        const mock = mockGuidelines.Instruction || [];
        setGuidelines(mock.map((m, i) => ({
          id: `mock-${i}`,
          title: m.title,
          titleMm: m.titleMm,
          subtitle: m.subtitle,
          subtitleMm: m.subtitleMm,
          deepLink: '',
          status: true,
          guidelineType: 'Instruction',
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

  const currentGuideline = guidelines[0] ?? null;

  const sliderContent = currentGuideline ? (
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
  ) : null;

  return (
    <>
      <SEO title="Account Registration" description="Step-by-step guide for Account Registration" canonicalPath="/guideline/registration" />
      <div className="w-full">
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={fadeUp}
          className="relative overflow-hidden bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url("${guidelineImg}")` }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-black/60 to-black/40" />
          <div className="container mx-auto px-4 py-16 md:py-24 relative z-10">
            <div className="max-w-3xl mx-auto text-center text-white">
              <UserPlus className="h-16 w-16 mx-auto mb-6" />
              <h1 className="text-4xl md:text-5xl font-bold mb-6">{t('guideline.registration.title')}</h1>
              <p className="text-lg text-white/90">
                {t('guideline.registration.title')}
              </p>
            </div>
          </div>
        </motion.section>

        <div className="container mx-auto px-4 py-4 relative z-10">
          <Link
            to="/guideline"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t('guideline.back')}</span>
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
                <span className="inline-block px-4 py-1 mb-3 text-sm font-semibold text-primary bg-primary/10 rounded-full">
                  {t('home.guidelineSteps')}
                </span>
                <h2 className="text-3xl font-bold text-gray-900">
                  {isMy ? currentGuideline?.titleMm : currentGuideline?.title}
                </h2>
              </div>
              {loading ? (
                <div className="flex justify-center py-20">
                  <div className="w-8 h-8 border-2 border-[var(--primary)] border-t-transparent rounded-full animate-spin" />
                </div>
              ) : (
                <PrimarySliderWrapper>{sliderContent}</PrimarySliderWrapper>
              )}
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
                <span className="inline-block px-4 py-1 mb-2 text-sm font-semibold text-primary bg-primary/10 rounded-full">
                  {t('home.guidelineSteps')}
                </span>
                <h2 className="text-2xl font-bold text-gray-900">
                  {isMy ? currentGuideline?.titleMm : currentGuideline?.title}
                </h2>
              </div>
              {loading ? (
                <div className="flex justify-center py-20">
                  <div className="w-8 h-8 border-2 border-[var(--primary)] border-t-transparent rounded-full animate-spin" />
                </div>
              ) : (
                <TransferSliderInWhite>{sliderContent}</TransferSliderInWhite>
              )}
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
              <span className="inline-block px-3 py-0.5 mb-2 text-xs font-semibold text-primary bg-primary/10 rounded-full">
                {t('home.guidelineSteps')}
              </span>
              <h2 className="text-lg font-bold text-gray-900">
                {isMy ? currentGuideline?.titleMm : currentGuideline?.title}
              </h2>
            </div>
            {loading ? (
              <div className="flex justify-center py-20">
                <div className="w-8 h-8 border-2 border-[var(--primary)] border-t-transparent rounded-full animate-spin" />
              </div>
            ) : (
              <TransferSliderInWhite>{sliderContent}</TransferSliderInWhite>
            )}
          </motion.div>
        </div>
      </div>
    </>
  );
}
