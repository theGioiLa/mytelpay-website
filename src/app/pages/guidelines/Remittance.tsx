import { useState } from 'react';
import { Link } from 'react-router';
import { motion } from 'motion/react';
import { fadeUp, stagger, scaleIn, slideLeft, slideRight } from '../../utils/animation';
import {
  Globe,
  Wallet,
  ShieldCheck,
  Clock,
  ArrowRight,
  Send,
  CircleCheck,
  ChevronDown,
  ChevronUp,
  Landmark,
  Star,
  Users,
  Zap,
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  FileText,
  Phone,
  MapPin,
  CreditCard,
  Info,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import config from '../../../config';

interface FAQItem {
  question: string;
  answer: string;
}

function FAQAccordion({ items }: { items: FAQItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="space-y-3">
      {items.map((faq, index) => (
        <div
          key={index}
          className="bg-card rounded-[var(--radius-card)] border border-border overflow-hidden"
        >
          <button
            className="w-full flex items-center justify-between px-6 py-4 text-left transition-colors hover:bg-muted/30"
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
            aria-expanded={openIndex === index}
          >
            <span className="font-medium pr-4">{faq.question}</span>
            {openIndex === index ? (
              <ChevronUp className="h-5 w-5 flex-shrink-0" style={{ color: 'var(--primary)' }} />
            ) : (
              <ChevronDown className="h-5 w-5 flex-shrink-0 text-muted-foreground" />
            )}
          </button>
          {openIndex === index && (
            <div className="px-6 pb-5 text-sm text-muted-foreground leading-relaxed border-t border-border/50 pt-4">
              {faq.answer}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export function Remittance() {
  const { t } = useTranslation();

  const benefits = t('remittance.benefits.items', { returnObjects: true }) as Array<{ title: string; description: string }>;
  const benefitIcons: React.ElementType[] = [Zap, ShieldCheck, Wallet, Clock];

  const steps = t('remittance.howItWorks.steps', { returnObjects: true }) as Array<{ title: string; description: string }>;
  const stepIcons: React.ElementType[] = [Send, Wallet, ShieldCheck, CircleCheck];

  const countries: { name: string; code: string }[] = [
    { name: t('remittance.countries.thailand'), code: 'th' },
    { name: t('remittance.countries.singapore'), code: 'sg' },
  ];

  const whyCards = t('remittance.whyChoose.items', { returnObjects: true }) as Array<{ title: string; description: string }>;
  const whyCardIcons: React.ElementType[] = [Star, ShieldCheck, Users, Globe];

  const guidelineRequirements = t('remittance.guidelines.requirements', { returnObjects: true }) as Array<{ title: string; description: string }>;
  const guidelineReqIcons: React.ElementType[] = [Phone, FileText, CreditCard, MapPin];

  const guidelineTips = t('remittance.guidelines.tips', { returnObjects: true }) as Array<{ title: string; description: string }>;
  const guidelineTipIcons: React.ElementType[] = [CheckCircle2, Info, AlertTriangle, CheckCircle2];
  const guidelineTipTypes: Array<'info' | 'warning' | 'success'> = ['success', 'info', 'warning', 'success'];

  const faqs = t('remittance.faq.items', { returnObjects: true }) as FAQItem[];

  const checklistItems = t('remittance.guidelines.checklist', { returnObjects: true }) as string[];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        className="relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%)' }}
      >
        <div className="absolute inset-0 pointer-events-none opacity-10">
          <Globe className="absolute -top-8 -right-8 h-64 w-64 text-white" />
          <Wallet className="absolute bottom-4 -left-10 h-48 w-48 text-white" />
        </div>
        <div className="container mx-auto px-4 py-16 md:py-28 relative z-10">
          <div className="max-w-3xl mx-auto text-center text-white">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white/20 mb-6 mx-auto">
              <Globe className="h-10 w-10 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              {t('remittance.hero.title')}
            </h1>
            <p className="text-lg text-white/90 mb-10 max-w-2xl mx-auto">
              {t('remittance.hero.subtitle')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={config.appDownloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-[var(--radius-button)] font-semibold bg-white transition-all hover:scale-105 hover:shadow-[var(--shadow-lg)]"
                style={{ color: 'var(--primary)' }}
              >
                <Wallet className="h-5 w-5" />
                {t('remittance.hero.receiveNow')}
              </a>

            </div>
          </div>
        </div>
      </motion.section>

      {/* Key Benefits Section */}

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        className="container mx-auto px-4 py-4 relative z-10"
      >
        <Link
          to="/guideline"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t('guideline.back')}</span>
        </Link>
      </motion.div>

      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        className="py-16 md:py-24"
      >
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="text-center mb-12"
            >
              <h2 className="text-3xl font-bold mb-4">{t('remittance.benefits.title')}</h2>
              <p className="text-muted-foreground max-w-xl mx-auto">
                {t('remittance.benefits.subtitle')}
              </p>
            </motion.div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {benefits.map((benefit, index) => {
                const Icon = benefitIcons[index];
                return (
                  <motion.div
                    key={index}
                    variants={fadeUp}
                    className="bg-card rounded-[var(--radius-card)] p-6 border border-border text-center transition-all hover:shadow-[var(--shadow-md)] hover:scale-105"
                  >
                    <div
                      className="inline-flex items-center justify-center w-14 h-14 rounded-full mb-4"
                      style={{ backgroundColor: 'var(--primary-soft)' }}
                    >
                      <Icon className="h-7 w-7" style={{ color: 'var(--primary)' }} />
                    </div>
                    <h3 className="font-semibold mb-2">{benefit.title}</h3>
                    <p className="text-sm text-muted-foreground">{benefit.description}</p>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* How It Works Section */}
      <motion.section
        id="how-it-works"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        className="py-16 md:py-24 bg-muted/20"
      >
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="text-center mb-12"
            >
              <h2 className="text-3xl font-bold mb-4">{t('remittance.howItWorks.title')}</h2>
              <p className="text-muted-foreground max-w-xl mx-auto">
                {t('remittance.howItWorks.subtitle')}
              </p>
            </motion.div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {steps.map((step, index) => {
                const Icon = stepIcons[index];
                return (
                  <motion.div
                    key={index}
                    variants={fadeUp}
                    className="bg-card rounded-[var(--radius-card)] p-6 border border-border flex gap-5 items-start transition-all hover:shadow-[var(--shadow-md)]"
                  >
                    <div
                      className="flex items-center justify-center w-12 h-12 rounded-full flex-shrink-0 font-bold text-xl text-white"
                      style={{ backgroundColor: 'var(--primary)' }}
                    >
                      {index + 1}
                    </div>
                    <div className="flex-1 pt-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Icon className="h-5 w-5" style={{ color: 'var(--primary)' }} />
                        <h3 className="font-semibold">{step.title}</h3>
                      </div>
                      <p className="text-sm text-muted-foreground">{step.description}</p>
                    </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            </div>
          </div>
      </motion.section>

      {/* Guidelines Section */}
      <motion.section
        id="guidelines"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        className="py-16 md:py-24"
      >
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="text-center mb-12"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-4" style={{ backgroundColor: 'var(--primary-soft)' }}>
                <FileText className="h-8 w-8" style={{ color: 'var(--primary)' }} />
              </div>
              <h2 className="text-3xl font-bold mb-4">{t('remittance.guidelines.title')}</h2>
              <p className="text-muted-foreground max-w-xl mx-auto">
                {t('remittance.guidelines.subtitle')}
              </p>
            </motion.div>

            {/* Requirements */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="mb-12"
            >
              <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5" style={{ color: 'var(--primary)' }} />
                {t('remittance.guidelines.requirementsTitle')}
              </h3>
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={stagger}
                className="grid grid-cols-1 sm:grid-cols-2 gap-4"
              >
                {guidelineRequirements.map((req, index) => {
                  const Icon = guidelineReqIcons[index];
                  return (
                    <motion.div
                      key={index}
                      variants={fadeUp}
                      className="bg-card rounded-[var(--radius-card)] p-5 border border-border flex gap-4 items-start transition-all hover:shadow-[var(--shadow-md)] cursor-pointer"
                    >
                      <div
                        className="inline-flex items-center justify-center w-10 h-10 rounded-full flex-shrink-0"
                        style={{ backgroundColor: 'var(--primary-soft)' }}
                      >
                        <Icon className="h-5 w-5" style={{ color: 'var(--primary)' }} />
                      </div>
                      <div>
                        <h4 className="font-medium mb-1">{req.title}</h4>
                        <p className="text-sm text-muted-foreground">{req.description}</p>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            </motion.div>

            {/* Tips & Important Notes */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <Info className="h-5 w-5" style={{ color: 'var(--primary)' }} />
                {t('remittance.guidelines.tipsTitle')}
              </h3>
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={stagger}
                className="space-y-3"
              >
                {guidelineTips.map((tip, index) => {
                  const Icon = guidelineTipIcons[index];
                  const type = guidelineTipTypes[index];

                  const bgColor = type === 'success'
                    ? 'bg-green-50 dark:bg-green-950/30 border-green-200 dark:border-green-800'
                    : type === 'warning'
                    ? 'bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800'
                    : 'bg-blue-50 dark:bg-blue-950/30 border-blue-200 dark:border-blue-800';

                  const iconColor = type === 'success'
                    ? 'text-green-600 dark:text-green-400'
                    : type === 'warning'
                    ? 'text-amber-600 dark:text-amber-400'
                    : 'text-blue-600 dark:text-blue-400';

                  return (
                    <motion.div
                      key={index}
                      variants={fadeUp}
                      className={`rounded-[var(--radius-card)] p-4 border flex gap-4 items-start transition-all hover:shadow-[var(--shadow-sm)] cursor-pointer ${bgColor}`}
                    >
                      <Icon className={`h-5 w-5 flex-shrink-0 mt-0.5 ${iconColor}`} />
                      <div>
                        <h4 className="font-medium mb-1">{tip.title}</h4>
                        <p className="text-sm text-muted-foreground">{tip.description}</p>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            </motion.div>

            {/* Quick Checklist */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={scaleIn}
              className="mt-12 bg-card rounded-[var(--radius-card)] p-6 border border-border"
            >
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5" style={{ color: 'var(--primary)' }} />
                {t('remittance.guidelines.checklistTitle')}
              </h3>
              <motion.ul
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={stagger}
                className="space-y-3"
              >
                {checklistItems.map((item, index) => (
                  <motion.li
                    key={index}
                    variants={slideLeft}
                    className="flex items-start gap-3 text-sm"
                  >
                    <CircleCheck className="h-4 w-4 flex-shrink-0 mt-0.5" style={{ color: 'var(--primary)' }} />
                    <span>{item}</span>
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Supported Countries Section */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        className="py-16 md:py-24"
      >
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="text-center mb-12"
            >
              <h2 className="text-3xl font-bold mb-4">{t('remittance.countries.title')}</h2>
              <p className="text-muted-foreground max-w-xl mx-auto">
                {t('remittance.countries.subtitle')}
              </p>
            </motion.div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4"
            >
              {countries.map((country, index) => (
                <motion.div
                  key={index}
                  variants={scaleIn}
                  className="bg-card rounded-[var(--radius-card)] p-5 border border-border flex flex-col items-center justify-center transition-all hover:shadow-[var(--shadow-md)] hover:scale-105 hover:border-[var(--primary)]/40"
                >
                  <img
                    src={`https://hatscripts.github.io/circle-flags/flags/${country.code}.svg`}
                    alt={country.name}
                    className="w-12 h-12 mb-2"
                  />
                  <span className="text-sm font-medium">{country.name}</span>
                </motion.div>
              ))}
            </motion.div>
            <motion.p
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="text-center text-sm text-muted-foreground mt-6 flex items-center justify-center gap-2"
            >
              <Globe className="h-4 w-4" style={{ color: 'var(--primary)' }} />
              {t('remittance.countries.moreComing')}
            </motion.p>
          </div>
        </div>
      </motion.section>

      {/* Why Choose MytelPay Section */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        className="py-16 md:py-24 bg-muted/20"
      >
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="text-center mb-12"
            >
              <h2 className="text-3xl font-bold mb-4">{t('remittance.whyChoose.title')}</h2>
              <p className="text-muted-foreground max-w-xl mx-auto">
                {t('remittance.whyChoose.subtitle')}
              </p>
            </motion.div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
              className="grid grid-cols-1 sm:grid-cols-2 gap-6"
            >
              {whyCards.map((card, index) => {
                const Icon = whyCardIcons[index];
                return (
                  <motion.div
                    key={index}
                    variants={slideRight}
                    className="bg-card rounded-[var(--radius-card)] p-6 border border-border flex gap-4 items-start transition-all hover:shadow-[var(--shadow-md)]"
                  >
                    <div
                      className="inline-flex items-center justify-center w-12 h-12 rounded-full flex-shrink-0"
                      style={{ backgroundColor: 'var(--primary-soft)' }}
                    >
                      <Icon className="h-6 w-6" style={{ color: 'var(--primary)' }} />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">{card.title}</h3>
                      <p className="text-sm text-muted-foreground">{card.description}</p>
                    </div>
                  </motion.div>
                  );
                })}
              </motion.div>
            </div>
          </div>
      </motion.section>

      {/* FAQ Section */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        className="py-16 md:py-24"
      >
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="text-center mb-12"
            >
              <h2 className="text-3xl font-bold mb-4">{t('remittance.faq.title')}</h2>
              <p className="text-muted-foreground max-w-xl mx-auto">
                {t('remittance.faq.subtitle')}
              </p>
            </motion.div>
            <FAQAccordion items={faqs} />
          </div>
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={scaleIn}
        className="py-16 md:py-24"
        style={{ background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%)' }}
      >
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center text-white">
            <Landmark className="h-14 w-14 mx-auto mb-6 opacity-90" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {t('remittance.cta.title')}
            </h2>
            <p className="text-white/90 mb-10">
              {t('remittance.cta.subtitle')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={config.appDownloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-[var(--radius-button)] font-semibold bg-white transition-all hover:scale-105 hover:shadow-[var(--shadow-lg)]"
                style={{ color: 'var(--primary)' }}
              >
                <CircleCheck className="h-5 w-5" />
                {t('remittance.cta.register')}
              </a>
              <Link
                to="/faq"
                className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-[var(--radius-button)] font-semibold border-2 border-white/60 text-white transition-all hover:bg-white/10 hover:scale-105"
              >
                {t('remittance.cta.contactUs')}
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
