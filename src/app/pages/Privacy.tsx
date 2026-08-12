import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { fadeUp } from '../utils/animation';
import { Shield, Lock, Eye, UserCheck, Globe, Database, FileCheck, AlertTriangle, ExternalLink } from 'lucide-react';
import { SEO } from '../components/SEO';

export function Privacy() {
  const { t } = useTranslation();

  const sections = [
    {
      icon: UserCheck,
      titleKey: 'privacy.sections.infoCollect',
      itemsKey: 'privacy.sections.infoCollectItems'
    },
    {
      icon: Eye,
      titleKey: 'privacy.sections.howWeUse',
      itemsKey: 'privacy.sections.howWeUseItems'
    },
    {
      icon: Lock,
      titleKey: 'privacy.sections.sharing',
      itemsKey: 'privacy.sections.sharingItems'
    },
    {
      icon: Shield,
      titleKey: 'privacy.sections.security',
      itemsKey: 'privacy.sections.securityItems'
    }
  ];

  return (
    <>
    <SEO title="Privacy Policy" description="Privacy policy for MytelPay..." canonicalPath="/privacy" />
    <div className="w-full">
      <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="relative overflow-hidden bg-cover bg-center bg-no-repeat" style={{ backgroundImage: 'url("https://cdn.mytelpay.com.mm/website/banner/privacy.png")' }}>
        <div className="absolute inset-0 bg-gradient-to-br from-black/60 to-black/40" />
        <div className="container mx-auto px-4 py-16 md:py-24 relative z-10">
          <div className="max-w-3xl mx-auto text-center text-white">
            <Shield className="h-16 w-16 mx-auto mb-6" />
            <h1 className="text-4xl md:text-5xl font-bold mb-6">{t('privacy.title')}</h1>
            <p className="text-lg text-white/90">
              {t('privacy.subtitle')}
            </p>
          </div>
        </div>
      </motion.section>

      <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-[var(--primary-soft)] border border-[var(--primary)]/30 rounded-[var(--radius-card)] p-6 mb-8">
              <div className="flex gap-3">
                <FileCheck className="h-6 w-6 flex-shrink-0" style={{ color: 'var(--primary)' }} />
                <div>
                  <h3 className="font-semibold mb-2">{t('privacy.effective')} {t('privacy.effectiveDate')}</h3>
                  <p className="text-sm text-muted-foreground">
                    {t('privacy.updated')} {t('privacy.lastUpdated')}
                  </p>
                </div>
              </div>
            </div>

            <div className="prose prose-lg max-w-none space-y-8">
              <section>
                <h2 className="text-2xl font-bold mb-4">{t('privacy.sections.whoWeAre')}</h2>
                <p className="text-muted-foreground mb-4">
                  {t('privacy.sections.whoWeAreDesc')}
                </p>
                <div className="bg-card rounded-[var(--radius-card)] border border-border p-6">
                  <h3 className="font-semibold mb-3">{t('privacy.sections.whoWeAreOffice')}</h3>
                  <p className="text-muted-foreground mb-4">
                    {t('privacy.sections.whoWeAreAddress')}
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <span className="font-medium">{t('privacy.sections.whoWeAreSupportEmail')}</span>
                      <p className="text-muted-foreground">{t('privacy.sections.whoWeAreSupportEmailValue')}</p>
                    </div>
                    <div>
                      <span className="font-medium">{t('privacy.sections.whoWeArePhone')}</span>
                      <p className="text-muted-foreground">{t('privacy.sections.whoWeArePhoneValue')}</p>
                    </div>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">{t('privacy.sections.scope')}</h2>
                <p className="text-muted-foreground">
                  {t('privacy.sections.scopeDesc')}
                </p>
              </section>

              {sections.map((section, index) => {
                const items = t(section.itemsKey, { returnObjects: true }) as string[];
                return (
                  <section key={index}>
                    <div className="flex items-center gap-3 mb-4">
                      <section.icon className="h-8 w-8" style={{ color: 'var(--primary)' }} />
                      <h2 className="text-2xl font-bold">{t(section.titleKey)}</h2>
                    </div>
                    <ul className="space-y-2">
                      {items.map((item, itemIndex) => (
                        <li key={itemIndex} className="flex items-start gap-3">
                          <span className="inline-block w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ backgroundColor: 'var(--primary)' }}></span>
                          <span className="text-muted-foreground">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                );
              })}

              <section>
                <div className="flex items-center gap-3 mb-4">
                  <Globe className="h-8 w-8" style={{ color: 'var(--primary)' }} />
                  <h2 className="text-2xl font-bold">{t('privacy.sections.international')}</h2>
                </div>
                <p className="text-muted-foreground">
                  {t('privacy.sections.internationalDesc')}
                </p>
              </section>

              <section>
                <div className="flex items-center gap-3 mb-4">
                  <Database className="h-8 w-8" style={{ color: 'var(--primary)' }} />
                  <h2 className="text-2xl font-bold">{t('privacy.sections.retention')}</h2>
                </div>
                <p className="text-muted-foreground">
                  {t('privacy.sections.retentionDesc')}
                </p>
              </section>

              <section>
                <div className="flex items-center gap-3 mb-4">
                  <UserCheck className="h-8 w-8" style={{ color: 'var(--primary)' }} />
                  <h2 className="text-2xl font-bold">{t('privacy.sections.rights')}</h2>
                </div>
                <p className="text-muted-foreground mb-4">
                  {t('privacy.sections.rightsDesc')}
                </p>
                <div className="bg-muted/30 rounded-[var(--radius-card)] p-6">
                  <h3 className="font-semibold mb-3">{t('privacy.sections.rightsExerciseTitle')}</h3>
                  <ul className="space-y-2">
                    {(t('privacy.sections.rightsItems', { returnObjects: true }) as string[]).map((item, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="inline-block w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ backgroundColor: 'var(--primary)' }}></span>
                        <span className="text-muted-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              <section>
                <div className="flex items-center gap-3 mb-4">
                  <AlertTriangle className="h-8 w-8" style={{ color: 'var(--warning)' }} />
                  <h2 className="text-2xl font-bold">{t('privacy.sections.children')}</h2>
                </div>
                <p className="text-muted-foreground">
                  {t('privacy.sections.childrenDesc')}
                </p>
              </section>

              <section>
                <div className="flex items-center gap-3 mb-4">
                  <ExternalLink className="h-8 w-8" style={{ color: 'var(--primary)' }} />
                  <h2 className="text-2xl font-bold">{t('privacy.sections.thirdPartyLinks')}</h2>
                </div>
                <p className="text-muted-foreground">
                  {t('privacy.sections.thirdPartyLinksDesc')}
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">{t('privacy.sections.changes')}</h2>
                <p className="text-muted-foreground">
                  {t('privacy.sections.changesDesc')}
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">{t('privacy.sections.legal')}</h2>
                <p className="text-muted-foreground">
                  {t('privacy.sections.legalDesc')}
                </p>
              </section>
            </div>

            <div className="mt-12 p-6 rounded-[var(--radius-card)]" style={{ backgroundColor: 'var(--primary-soft)' }}>
              <h3 className="font-semibold mb-3 text-center">{t('privacy.noSell')}</h3>
              <p className="text-sm text-muted-foreground text-center">
                {t('privacy.noSellDesc')}
              </p>
            </div>
          </div>
        </div>
      </motion.section>
    </div>
    </>
  );
}
