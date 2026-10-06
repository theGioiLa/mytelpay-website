import { Target, Eye, Rocket, Users, Shield, Award } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { fadeUp, stagger, slideLeft, slideRight } from '../utils/animation';
import { SEO } from '../components/SEO';
import config from '../../config';

const values = [
  {
    icon: Shield,
    titleKey: 'about.values.trustworthy',
    descKey: 'about.values.trustworthyDesc'
  },
  {
    icon: Users,
    titleKey: 'about.values.customerFocused',
    descKey: 'about.values.customerFocusedDesc'
  },
  {
    icon: Rocket,
    titleKey: 'about.values.innovative',
    descKey: 'about.values.innovativeDesc'
  },
  {
    icon: Award,
    titleKey: 'about.values.reliable',
    descKey: 'about.values.reliableDesc'
  }
] as const;

const milestones = [
  { year: '2019', titleKey: 'about.journey.milestones.2019.title', descKey: 'about.journey.milestones.2019.desc' },
  { year: '2020', titleKey: 'about.journey.milestones.2020.title', descKey: 'about.journey.milestones.2020.desc' },
  { year: '2022', titleKey: 'about.journey.milestones.2022.title', descKey: 'about.journey.milestones.2022.desc' },
  { year: '2024', titleKey: 'about.journey.milestones.2024.title', descKey: 'about.journey.milestones.2024.desc' },
  { year: '2026', titleKey: 'about.journey.milestones.2026.title', descKey: 'about.journey.milestones.2026.desc' }
] as const;

export function About() {
  const { t } = useTranslation();

  return (
    <>
    <SEO title="About Us" description="Learn about MytelPay..." canonicalPath="/about" />
    <div className="w-full">
      <section className="relative overflow-hidden bg-cover bg-center bg-no-repeat" style={{ backgroundImage: 'url("https://cdn.mytelpay.com.mm/website/banner/about-us.png")' }}>
        <div className="absolute inset-0 bg-gradient-to-br from-black/60 to-black/40" />
        <div className="container mx-auto px-4 py-16 md:py-24 relative z-10">
          <div className="max-w-3xl mx-auto text-center text-white">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">{t('about.title')}</h1>
            <p className="text-lg md:text-xl text-white/90">
              {t('about.subtitle')}
            </p>
          </div>
        </div>
      </section>

      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        className="py-16 md:py-24"
      >
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="prose prose-lg max-w-none">
              <h2 className="text-3xl font-bold mb-6">{t('about.story.title')}</h2>
              <p className="text-muted-foreground mb-6">{t('about.story.para1')}</p>
              <p className="text-muted-foreground mb-6">{t('about.story.para2')}</p>
              <p className="text-muted-foreground">{t('about.story.para3')}</p>
            </div>
          </div>
        </div>
      </motion.section>

      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        className="py-16 md:py-24 bg-muted/30"
      >
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Target className="h-10 w-10" style={{ color: 'var(--primary)' }} />
                <h2 className="text-3xl font-bold">{t('about.mission.title')}</h2>
              </div>
              <p className="text-lg text-muted-foreground mb-8">{t('about.mission.text')}</p>

              <div className="flex items-center gap-3 mb-6">
                <Eye className="h-10 w-10" style={{ color: 'var(--primary)' }} />
                <h2 className="text-3xl font-bold">{t('about.vision.title')}</h2>
              </div>
              <p className="text-lg text-muted-foreground">{t('about.vision.text')}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {values.map((value, index) => (
                <div
                  key={index}
                  className="bg-card rounded-[var(--radius-card)] p-6 border border-border"
                >
                  <value.icon className="h-8 w-8 mb-4" style={{ color: 'var(--primary)' }} />
                  <h3 className="font-semibold mb-2">{t(value.titleKey)}</h3>
                  <p className="text-sm text-muted-foreground">{t(value.descKey)}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        className="py-16 md:py-24"
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{t('about.journey.title')}</h2>
            <p className="text-lg text-muted-foreground">{t('about.journey.subtitle')}</p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-border hidden md:block"></div>

              <div className="space-y-8">
                {milestones.map((milestone, index) => (
                  <div key={index} className="relative flex items-start gap-6">
                    <div className="hidden md:flex items-center justify-center w-16 h-16 rounded-full bg-card border-4 border-background shrink-0" style={{ backgroundColor: 'var(--primary)' }}>
                      <span className="text-white font-bold">{milestone.year}</span>
                    </div>
                    <div className="flex-1 bg-card rounded-[var(--radius-card)] p-6 border border-border">
                      <div className="flex items-center gap-3 mb-2 md:hidden">
                        <div className="inline-flex items-center justify-center px-3 py-1 rounded-full text-sm font-bold text-white" style={{ backgroundColor: 'var(--primary)' }}>
                          {milestone.year}
                        </div>
                      </div>
                      <h3 className="font-semibold text-lg mb-2">{t(milestone.titleKey)}</h3>
                      <p className="text-muted-foreground">{t(milestone.descKey)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        className="py-16 md:py-24 bg-muted/30"
      >
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto bg-card rounded-[var(--radius-xl)] p-8 md:p-12 border border-border">
            <h2 className="text-3xl font-bold mb-6 text-center">{t('about.company.title')}</h2>
            <div className="space-y-4">
              <div className="flex flex-col md:flex-row md:items-center gap-2">
                <span className="font-semibold min-w-[180px]">{t('about.company.name')}</span>
                <span className="text-muted-foreground">{config.author}</span>
              </div>
              <div className="flex flex-col md:flex-row md:items-center gap-2">
                <span className="font-semibold min-w-[180px]">{t('about.company.address')}</span>
                <span className="text-muted-foreground">{config.address.streetAddress}, {config.address.addressLocality}, {config.address.addressRegion}, {config.address.addressCountry}</span>
              </div>
              <div className="flex flex-col md:flex-row md:items-center gap-2">
                <span className="font-semibold min-w-[180px]">{t('about.company.hotline')}</span>
                <span className="text-muted-foreground">{config.contactPoint.telephone}</span>
              </div>
              <div className="flex flex-col md:flex-row md:items-center gap-2">
                <span className="font-semibold min-w-[180px]">{t('about.company.businessEmail')}</span>
                <span className="text-muted-foreground">{config.contactPoint.mail}</span>
              </div>
              <div className="flex flex-col md:flex-row md:items-center gap-2">
                <span className="font-semibold min-w-[180px]">{t('about.company.supportEmail')}</span>
                <span className="text-muted-foreground">{config.contactPoint.complianceMail}</span>
              </div>
            </div>
          </div>
        </div>
      </motion.section>
    </div>
    </>
  );
}
