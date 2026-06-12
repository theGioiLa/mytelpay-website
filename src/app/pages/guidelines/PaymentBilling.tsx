import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useLocation } from 'react-router';
import { Zap, Wifi, Satellite, Tv, ChevronRight, ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';
import { fadeUp } from '../../utils/animation';
import { PrimarySliderWrapper, TransferSliderInWhite } from '../../components/EasyToUse';
import { Slider } from '../../components/Slider';
import { SEO } from '../../components/SEO';
import { fetchGuidelines, type GuidelineItem } from '../../apis/api';
import { mockGuidelines } from '../../data/mockData';
const paymentBillingImg = '/assets/images/payment-billing.jpeg';

function guideIcon(guide: GuidelineItem) {
  const title = guide.title.toLowerCase();
  if (title.includes('electric')) return Zap;
  if (title.includes('ftth')) return Wifi;
  if (title.includes('skynet')) return Satellite;
  if (title.includes('tv360') || title.includes('tv')) return Tv;
  return Zap;
}

function ServiceButton({
  label,
  icon: Icon,
  active,
  onClick,
}: {
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`group flex items-center space-x-4 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-2 ${
        active
          ? 'bg-[var(--primary-soft)] text-gray-700 border-primary'
          : 'bg-white text-gray-700 border-transparent hover:border-primary/30 hover:bg-[var(--primary-soft)]/60'
      }`}
    >
      <div className="flex-none h-20 w-20 flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 rounded-l-xl">
        <Icon className="w-8 h-8 text-primary transition-transform duration-300 group-hover:scale-110" />
      </div>
      <span className="text-base font-semibold transition-colors duration-300">
        {label}
      </span>
      <ChevronRight className={`w-5 h-5 ml-auto transition-colors duration-300 ${
        active ? 'text-primary' : 'text-gray-300'
      }`} />
    </button>
  );
}

export function PaymentBilling() {
  const { t, i18n } = useTranslation();
  const isMy = i18n.language === 'my';
  const location = useLocation();
  const isGuidelineContext = location.pathname.startsWith('/guideline');
  const [guidelines, setGuidelines] = useState<GuidelineItem[]>([]);
  const [activeIdx, setActiveIdx] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const data = await fetchGuidelines('BillPayment');
      setGuidelines(data);
      console.log(data);
      setLoading(false);
    }
    load();
  }, []);

  const currentGuideline = guidelines[activeIdx] ?? null;

  console.log(currentGuideline);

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

  function renderServiceButtons() {
    return guidelines.map((g, idx) => (
      <ServiceButton
        key={g.id}
        label={isMy ? g.titleMm : g.title}
        icon={guideIcon(g)}
        active={activeIdx === idx}
        onClick={() => setActiveIdx(idx)}
      />
    ));
  }

  return (
    <>
    <SEO title="Bill Payment" description="Pay your bills easily with MytelPay..." canonicalPath="/services/payment-billing" />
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
          <img src={paymentBillingImg} alt="Payment billing" className="w-full" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-8 md:p-12 text-white">
            <div className="inline-block px-4 py-1.5 mb-3 text-xs font-semibold tracking-wider uppercase bg-white/20 backdrop-blur-sm rounded-full">
              {t('paymentBilling.payBillsTitle')}
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{t('paymentBilling.payBillsTitle')}</h2>
          </div>
        </motion.div>

        <div className="container px-5 py-4 mx-auto">
          <Link
            to={isGuidelineContext ? '/guideline' : '/services'}
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            {isGuidelineContext ? t('guideline.back') : t('paymentBilling.backToServices')}
          </Link>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="container px-5 mx-auto"
        >
          <div className="py-12">
            <div className="text-center mb-8">
              <span className="inline-block px-4 py-1 mb-3 text-sm font-semibold text-primary bg-primary/10 rounded-full">{t('paymentBilling.chooseServices')}</span>
              <h2 className="text-3xl font-bold text-gray-900">{t('paymentBilling.chooseServices')}</h2>
            </div>
            <div className="flex justify-center gap-4 flex-wrap">
              {renderServiceButtons()}
            </div>
          </div>

          {currentGuideline && (
            <motion.div
              key={currentGuideline.id}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="max-w-3xl mx-auto text-center pb-6"
            >
              <span className="inline-block px-4 py-1 mb-3 text-sm font-semibold text-primary bg-primary/10 rounded-full">{isMy ? currentGuideline.titleMm : currentGuideline.title}</span>
              <h2 className="text-3xl font-bold text-gray-900">{isMy ? currentGuideline.titleMm : currentGuideline.title}</h2>
              <p className="mt-4 text-lg text-gray-600 leading-relaxed">{isMy ? currentGuideline?.contentMm : currentGuideline?.content}</p>
            </motion.div>
          )}
        </motion.div>

        <div className="container px-5 mx-auto">
          <motion.div
            key={currentGuideline?.id}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="py-14"
          >
            <div className="text-center mb-10">
              <span className="inline-block px-4 py-1 mb-3 text-sm font-semibold text-primary bg-primary/10 rounded-full">{t('paymentBilling.instructionTitle')}</span>
              <h2 className="text-3xl font-bold text-gray-900">{t('paymentBilling.instructionTitle')}</h2>
            </div>
            {loading ? (
              <div className="flex justify-center py-20">
                <div className="w-8 h-8 border-2 border-[var(--primary)] border-t-transparent rounded-full animate-spin" />
              </div>
            ) : (
              <PrimarySliderWrapper>{sliderContent}</PrimarySliderWrapper>
            )}
          </motion.div>
        </div>

        <div className="h-20"></div>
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
          <img src={paymentBillingImg} alt="Payment billing" className="w-full" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-6 text-white">
            <div className="inline-block px-3 py-1 mb-2 text-xs font-semibold tracking-wider uppercase bg-white/20 backdrop-blur-sm rounded-full">
              {t('paymentBilling.payBillsTitle')}
            </div>
            <h2 className="text-2xl font-bold mb-3">{t('paymentBilling.payBillsTitle')}</h2>
          </div>
        </motion.div>

        <div className="container px-5 py-4 mx-auto">
          <Link
            to={isGuidelineContext ? '/guideline' : '/services'}
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            {isGuidelineContext ? t('guideline.back') : t('paymentBilling.backToServices')}
          </Link>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="container px-5 mx-auto"
        >
          <div className="py-8">
            <div className="text-center mb-6">
              <span className="inline-block px-4 py-1 mb-2 text-sm font-semibold text-primary bg-primary/10 rounded-full">{t('paymentBilling.chooseServices')}</span>
              <h2 className="text-2xl font-bold text-gray-900">{t('paymentBilling.chooseServices')}</h2>
            </div>
            <div className="flex flex-col items-center gap-3">
              <div className="flex gap-3">
                {renderServiceButtons()}
              </div>
            </div>
          </div>

          {currentGuideline && (
            <motion.div
              key={currentGuideline.id}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="max-w-2xl mx-auto text-center pb-4"
            >
              <span className="inline-block px-4 py-1 mb-2 text-sm font-semibold text-primary bg-primary/10 rounded-full">{isMy ? currentGuideline.titleMm : currentGuideline.title}</span>
              <h2 className="text-xl font-bold text-gray-900">{isMy ? currentGuideline.titleMm : currentGuideline.title}</h2>
              <p className="mt-3 text-base text-gray-600">{isMy ? currentGuideline.subtitleMm : currentGuideline.subtitle}</p>
            </motion.div>
          )}
        </motion.div>

        <motion.div
          key={currentGuideline?.id}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="py-10"
        >
          <div className="text-center mb-8">
            <span className="inline-block px-4 py-1 mb-2 text-sm font-semibold text-primary bg-primary/10 rounded-full">{t('paymentBilling.instructionTitle')}</span>
            <h2 className="text-2xl font-bold text-gray-900">{t('paymentBilling.instructionTitle')}</h2>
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

      {/* Mobile xs Layout */}
      <div className="block sm:hidden">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="relative"
        >
          <img src={paymentBillingImg} alt="Payment billing" className="w-full" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-5 text-white">
            <div className="inline-block px-3 py-1 mb-2 text-xs font-semibold tracking-wider uppercase bg-white/20 backdrop-blur-sm rounded-full">
              {t('paymentBilling.payBillsTitle')}
            </div>
            <p className="text-xl font-bold mb-3">{t('paymentBilling.payBillsTitle')}</p>
          </div>
        </motion.div>

        <div className="container px-5 py-4 mx-auto">
          <Link
            to={isGuidelineContext ? '/guideline' : '/services'}
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            {isGuidelineContext ? t('guideline.back') : t('paymentBilling.backToServices')}
          </Link>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="container px-5 mx-auto"
        >
          <div className="py-6">
            <div className="text-center mb-4">
              <span className="inline-block px-3 py-0.5 mb-2 text-xs font-semibold text-primary bg-primary/10 rounded-full">{t('paymentBilling.chooseServices')}</span>
              <h2 className="text-lg font-bold text-gray-900">{t('paymentBilling.chooseServices')}</h2>
            </div>
            <div className="flex flex-col items-center gap-3">
              {renderServiceButtons()}
            </div>
          </div>

          {currentGuideline && (
            <motion.div
              key={currentGuideline.id}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="text-center pb-4"
            >
              <span className="inline-block px-3 py-0.5 mb-2 text-xs font-semibold text-primary bg-primary/10 rounded-full">{isMy ? currentGuideline.titleMm : currentGuideline.title}</span>
              <h2 className="text-lg font-bold text-gray-900">{isMy ? currentGuideline.titleMm : currentGuideline.title}</h2>
              <p className="mt-2 text-sm text-gray-600 leading-relaxed">{isMy ? currentGuideline.subtitleMm : currentGuideline.subtitle}</p>
            </motion.div>
          )}
        </motion.div>

        <motion.div
          key={currentGuideline?.id}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="py-8 px-6"
        >
          <div className="text-center mb-6">
            <span className="inline-block px-3 py-0.5 mb-2 text-xs font-semibold text-primary bg-primary/10 rounded-full">{t('paymentBilling.instructionTitle')}</span>
            <h2 className="text-lg font-bold text-gray-900">{t('paymentBilling.instructionTitle')}</h2>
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
    </motion.div>
    </>
  );
}
