import { Link } from 'react-router';
import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { fadeUp, stagger, scaleIn, slideLeft } from '../../utils/animation';
import { FileText, UserPlus, Wallet, CreditCard, Send, ArrowDownToLine, AlertCircle, Globe } from 'lucide-react';
import { SEO } from '../../components/SEO';
import config from '../../../config';

export function Guideline() {
  const { t } = useTranslation();

  const guidelineCategories = [
    {
      icon: UserPlus,
      titleKey: 'guideline.categories.registration',
      descKey: 'guideline.categories.registrationDesc',
      status: 'available',
      to: '/guideline/registration'
    },
    {
      icon: FileText,
      titleKey: 'guideline.categories.general',
      descKey: 'guideline.categories.generalDesc',
      status: 'coming-soon'
    },
    {
      icon: CreditCard,
      titleKey: 'guideline.categories.billPayment',
      descKey: 'guideline.categories.billPaymentDesc',
      status: 'available',
      to: '/guideline/payment-billing'
    },
    {
      icon: Wallet,
      titleKey: 'guideline.categories.cashInOut',
      descKey: 'guideline.categories.cashInOutDesc',
      status: 'available',
      to: '/guideline/cash-in-out'
    },
    {
      icon: Send,
      titleKey: 'guideline.categories.transfer',
      descKey: 'guideline.categories.transferDesc',
      status: 'available',
      to: '/guideline/transfer-money'
    },
    {
      icon: Globe,
      titleKey: 'guideline.categories.remittance',
      descKey: 'guideline.categories.remittanceDesc',
      status: 'available',
      to: '/guideline/remittance'
    }
  ];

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
          backgroundImage: 'url("https://cdn.mytelpay.com.mm/website/banner/guideline.png")',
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
            <motion.h2
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="text-3xl font-bold mb-8 text-center"
            >
              {t('guideline.categories.title')}
            </motion.h2>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16"
            >
              {guidelineCategories.map((category, index) => {
                const cardContent = (
                  <motion.div
                    variants={scaleIn}
                    className="bg-card rounded-[var(--radius-card)] p-6 border border-border transition-all duration-300 hover:shadow-[var(--shadow-md)] hover:scale-105 h-full flex flex-col"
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
                    <div className="flex-1" />
                    <p className="text-sm text-muted-foreground">{t(category.descKey)}</p>
                  </motion.div>
                );

                return category.status === 'available' ? (
                  <Link key={index} to={category.to!}>
                    {cardContent}
                  </Link>
                ) : (
                  <div key={index}>{cardContent}</div>
                );
              })}
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <motion.h2
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="text-3xl font-bold mb-8 text-center"
              >
                {t('guideline.tips.title')}
              </motion.h2>
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={stagger}
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
              >
                {generalTips.map((tip, index) => (
                  <motion.div
                    key={index}
                    variants={slideLeft}
                    className="bg-card rounded-[var(--radius-card)] p-6 border border-border"
                  >
                    <h3 className="font-semibold mb-3 flex items-center gap-2">
                      <span className="inline-block w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--primary)' }}></span>
                      {tip.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">{tip.description}</p>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="mt-12 bg-[var(--warning)]/10 border border-[var(--warning)]/30 rounded-[var(--radius-card)] p-6"
            >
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
              </motion.div>
            </div>
          </div>
      </motion.section>
    </div>
    </>
  );
}
