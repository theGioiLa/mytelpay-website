import { useState } from 'react';
import { motion } from 'motion/react';
import { fadeUp } from '../utils/animation';
import { HelpCircle, ChevronDown, ChevronUp, Phone } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { SEO } from '../components/SEO';

interface FaqItem {
  q: string;
  a: string;
}

const categories = [
  { id: 'general', labelKey: 'faq.categories.general' },
  { id: 'cashin', labelKey: 'faq.categories.cashin' },
  { id: 'topup', labelKey: 'faq.categories.topup' },
  { id: 'transfer', labelKey: 'faq.categories.transfer' },
  { id: 'ftth', labelKey: 'faq.categories.ftth' },
  { id: 'gamecard', labelKey: 'faq.categories.gamecard' }
] as const;

export function FAQ() {
  const { t } = useTranslation();
  const [activeCategory, setActiveCategory] = useState('general');
  const [openQuestion, setOpenQuestion] = useState<number | null>(null);

  return (
    <>
    <SEO title="FAQ" description="Frequently asked questions about MytelPay..." canonicalPath="/faq" />
    <div className="w-full">
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        variants={fadeUp}
        className="relative overflow-hidden bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url("https://cdn.mytelpay.com.mm/website/banner/faq.png")',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-black/60 to-black/40" />
        <div className="container mx-auto px-4 py-16 md:py-24 relative z-10">
          <div className="max-w-3xl mx-auto text-center text-white">
            <HelpCircle className="h-16 w-16 mx-auto mb-6" />
            <h1 className="text-4xl md:text-5xl font-bold mb-6">{t('faq.title')}</h1>
            <p className="text-lg text-white/90">
              {t('faq.subtitle')}
            </p>
          </div>
        </div>
      </motion.section>

      <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-wrap gap-2 mb-8">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => {
                    setActiveCategory(category.id);
                    setOpenQuestion(null);
                  }}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    activeCategory === category.id
                      ? 'text-white shadow-md'
                      : 'bg-muted hover:bg-muted/80'
                  }`}
                  style={activeCategory === category.id ? { backgroundColor: 'var(--primary)' } : {}}
                >
                  {t(category.labelKey)}
                </button>
              ))}
            </div>

            <div className="space-y-4">
              {(
                t(`faq.items.${activeCategory}`, { returnObjects: true }) as FaqItem[]
              ).map((item, index) => (
                <div
                  key={index}
                  className="bg-card rounded-[var(--radius-card)] border border-border overflow-hidden"
                >
                  <button
                    onClick={() => setOpenQuestion(openQuestion === index ? null : index)}
                    className="w-full px-6 py-4 flex items-center justify-between gap-4 hover:bg-muted/50 transition-colors"
                  >
                    <span className="font-semibold text-left">{item.q}</span>
                    {openQuestion === index ? (
                      <ChevronUp className="h-5 w-5 flex-shrink-0" style={{ color: 'var(--primary)' }} />
                    ) : (
                      <ChevronDown className="h-5 w-5 flex-shrink-0 text-muted-foreground" />
                    )}
                  </button>
                  {openQuestion === index && (
                    <div className="px-6 py-4 border-t border-border bg-muted/30">
                      <p className="text-muted-foreground">{item.a}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-12 p-8 rounded-[var(--radius-xl)] text-center" style={{ background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%)' }}>
              <Phone className="h-12 w-12 mx-auto mb-4 text-white" />
              <h3 className="text-2xl font-bold text-white mb-2">{t('faq.support.title')}</h3>
              <p className="text-white/90 mb-6">{t('faq.support.subtitle')}</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="tel:999"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-white font-medium transition-all duration-300 hover:scale-105 shadow-lg"
                  style={{ color: 'var(--primary)' }}
                >
                  <Phone className="h-5 w-5" />
                  {t('faq.support.call')} 999
                </a>
                <a
                  href="tel:09688000999"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-white/10 backdrop-blur-sm text-white font-medium border-2 border-white/30 transition-all duration-300 hover:bg-white/20"
                >
                  <Phone className="h-5 w-5" />
                  09 688 000 999
                </a>
              </div>
            </div>
          </div>
        </div>
      </motion.section>
    </div>
    </>
  );
}
