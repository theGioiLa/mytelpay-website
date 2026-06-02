import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { fadeUp } from '../utils/animation';
import { FileText, UserPlus, Wallet, CreditCard, Send, AlertCircle } from 'lucide-react';
import { SEO } from '../components/SEO';

interface StepItem {
  title: string;
  description: string;
}

export function Guideline() {
  const { t } = useTranslation();

  const guidelineCategories = [
    {
      icon: UserPlus,
      titleKey: 'guideline.categories.registration',
      descKey: 'guideline.categories.registrationDesc',
      status: 'available'
    },
    {
      icon: FileText,
      titleKey: 'guideline.categories.general',
      descKey: 'guideline.categories.generalDesc',
      status: 'available'
    },
    {
      icon: CreditCard,
      titleKey: 'guideline.categories.billPayment',
      descKey: 'guideline.categories.billPaymentDesc',
      status: 'coming-soon'
    },
    {
      icon: Wallet,
      titleKey: 'guideline.categories.cashInOut',
      descKey: 'guideline.categories.cashInOutDesc',
      status: 'coming-soon'
    },
    {
      icon: Send,
      titleKey: 'guideline.categories.transfer',
      descKey: 'guideline.categories.transferDesc',
      status: 'coming-soon'
    }
  ];

  const registrationSteps = t('guideline.registration.steps', { returnObjects: true }) as StepItem[];
  const generalTips = t('guideline.tips.items', { returnObjects: true }) as StepItem[];

  return (
    <>
    <SEO title="Guidelines" description="Step-by-step guides for MytelPay..." canonicalPath="/guideline" />
    <div className="w-full">
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        variants={fadeUp}
        className="relative overflow-hidden bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url("/assets/images/guideline.png")',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-black/60 to-black/40" />
        <div className="container mx-auto px-4 py-16 md:py-24 relative z-10">
          <div className="max-w-3xl mx-auto text-center text-white">
            <FileText className="h-16 w-16 mx-auto mb-6" />
            <h1 className="text-4xl md:text-5xl font-bold mb-6">{t('guideline.title')}</h1>
            <p className="text-lg text-white/90">
              {t('guideline.subtitle')}
            </p>
          </div>
        </div>
      </motion.section>

      <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center">{t('guideline.categories.title')}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
              {guidelineCategories.map((category, index) => (
                <div
                  key={index}
                  className="bg-card rounded-[var(--radius-card)] p-6 border border-border transition-all duration-300 hover:shadow-[var(--shadow-md)] hover:scale-105"
                >
                  <div className="flex items-center justify-between mb-4">
                    <category.icon className="h-10 w-10" style={{ color: 'var(--primary)' }} />
                    {category.status === 'coming-soon' && (
                      <span className="px-3 py-1 rounded-full text-xs font-medium bg-[var(--warning)]/10 text-[var(--warning)]">
                        {t('guideline.categories.comingSoon')}
                      </span>
                    )}
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{t(category.titleKey)}</h3>
                  <p className="text-sm text-muted-foreground">{t(category.descKey)}</p>
                </div>
              ))}
            </div>

            <div className="bg-muted/30 rounded-[var(--radius-xl)] p-8 mb-16">
              <h2 className="text-3xl font-bold mb-8 text-center">{t('guideline.registration.title')}</h2>
              <div className="space-y-6">
                {registrationSteps.map((step, index) => (
                  <div key={index} className="flex gap-6 items-start">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full flex-shrink-0 font-bold text-xl text-white" style={{ backgroundColor: 'var(--primary)' }}>
                      {index + 1}
                    </div>
                    <div className="flex-1 pt-1">
                      <h3 className="font-semibold text-lg mb-2">{step.title}</h3>
                      <p className="text-muted-foreground">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-8 text-center">{t('guideline.tips.title')}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {generalTips.map((tip, index) => (
                  <div
                    key={index}
                    className="bg-card rounded-[var(--radius-card)] p-6 border border-border"
                  >
                    <h3 className="font-semibold mb-3 flex items-center gap-2">
                      <span className="inline-block w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--primary)' }}></span>
                      {tip.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">{tip.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-12 bg-[var(--warning)]/10 border border-[var(--warning)]/30 rounded-[var(--radius-card)] p-6">
              <div className="flex gap-4">
                <AlertCircle className="h-6 w-6 flex-shrink-0" style={{ color: 'var(--warning)' }} />
                <div>
                  <h3 className="font-semibold mb-2">{t('guideline.needHelp.title')}</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    {t('guideline.needHelp.text')}
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href="http://onelink.to/mytelpayeuv2"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center px-4 py-2 rounded-lg text-sm font-medium text-white transition-all duration-300 hover:scale-105"
                      style={{ backgroundColor: 'var(--primary)' }}
                    >
                      {t('guideline.needHelp.openApp')}
                    </a>
                    <a
                      href="tel:999"
                      className="inline-flex items-center justify-center px-4 py-2 rounded-lg text-sm font-medium border border-border bg-card hover:bg-muted transition-all"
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
