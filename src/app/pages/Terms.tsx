import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { fadeUp } from '../utils/animation';
import { FileText, AlertCircle } from 'lucide-react';

export function Terms() {
  const { t } = useTranslation();
  const accountLevels = t('terms.accountLevelsData', { returnObjects: true }) as Array<{
    level: string;
    type: string;
    kyc: string;
    dailyLimit: string;
    monthlyLimit: string;
    maxBalance: string;
  }>;

  return (
    <div className="w-full">
      <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="relative overflow-hidden bg-cover bg-center bg-no-repeat" style={{ backgroundImage: 'url("/assets/images/toc.png")' }}>
        <div className="absolute inset-0 bg-gradient-to-br from-black/60 to-black/40" />
        <div className="container mx-auto px-4 py-16 md:py-24 relative z-10">
          <div className="max-w-3xl mx-auto text-center text-white">
            <FileText className="h-16 w-16 mx-auto mb-6" />
            <h1 className="text-4xl md:text-5xl font-bold mb-6">{t('terms.title')}</h1>
            <p className="text-lg text-white/90">
              {t('terms.subtitle')}
            </p>
          </div>
        </div>
      </motion.section>

      <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-[var(--warning)]/10 border border-[var(--warning)]/30 rounded-[var(--radius-card)] p-6 mb-8">
              <div className="flex gap-3">
                <AlertCircle className="h-6 w-6 flex-shrink-0" style={{ color: 'var(--warning)' }} />
                <div>
                  <h3 className="font-semibold mb-2">{t('terms.notice')}</h3>
                  <p className="text-sm text-muted-foreground">
                    {t('terms.noticeText')}
                  </p>
                </div>
              </div>
            </div>

            <div className="prose prose-lg max-w-none space-y-8">
              <section>
                <h2 className="text-2xl font-bold mb-4">1. {t('terms.sections.eligibility')}</h2>
                <p className="text-muted-foreground">
                  {t('terms.eligibilityContent')}
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">2. {t('terms.sections.accountLevels')}</h2>
                <p className="text-muted-foreground mb-6">
                  {t('terms.accountLevelsContent')}
                </p>
                <div className="space-y-4">
                  {accountLevels.map((level, index) => (
                    <div key={index} className="bg-card rounded-[var(--radius-card)] border border-border p-6">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="inline-flex items-center justify-center px-3 py-1 rounded-full text-sm font-bold text-white" style={{ backgroundColor: 'var(--primary)' }}>
                          {level.level}
                        </div>
                        <span className="font-semibold">{level.type}</span>
                      </div>
                      <div className="space-y-2 text-sm">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div>
                            <span className="font-medium">{t('terms.dailyLimit')}</span>
                            <p className="text-muted-foreground">{level.dailyLimit}</p>
                          </div>
                          <div>
                            <span className="font-medium">{t('terms.monthlyLimit')}</span>
                            <p className="text-muted-foreground">{level.monthlyLimit}</p>
                          </div>
                          <div>
                            <span className="font-medium">{t('terms.maxBalance')}</span>
                            <p className="text-muted-foreground">{level.maxBalance}</p>
                          </div>
                        </div>
                        <div className="pt-2 border-t border-border mt-3">
                          <span className="font-medium">{t('terms.kycRequirements')}</span>
                          <p className="text-muted-foreground">{level.kyc}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">3. {t('terms.sections.services')}</h2>
                <p className="text-muted-foreground">
                  {t('terms.servicesContent')}
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">4. {t('terms.sections.transactions')}</h2>
                <p className="text-muted-foreground">
                  {t('terms.transactionsContent')}
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">5. {t('terms.sections.fees')}</h2>
                <p className="text-muted-foreground">
                  {t('terms.feesContent')}
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">6. {t('terms.sections.security')}</h2>
                <p className="text-muted-foreground">
                  {t('terms.securityContent')}
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">7. {t('terms.sections.complaints')}</h2>
                <p className="text-muted-foreground mb-4">
                  {t('terms.complaintsContent')}
                </p>
                <p className="text-muted-foreground">
                  {t('terms.complaintsContact')}
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">8. {t('terms.sections.liability')}</h2>
                <p className="text-muted-foreground">
                  {t('terms.liabilityContent')}
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">9. {t('terms.sections.termination')}</h2>
                <p className="text-muted-foreground mb-4">
                  {t('terms.terminationContent')}
                </p>
                <p className="text-muted-foreground">
                  {t('terms.terminationNote')}
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">10. {t('terms.sections.dispute')}</h2>
                <p className="text-muted-foreground">
                  {t('terms.disputeContent')}
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">11. {t('terms.sections.changes')}</h2>
                <p className="text-muted-foreground">
                  {t('terms.changesContent')}
                </p>
              </section>
            </div>

            <div className="mt-12 p-6 bg-muted/30 rounded-[var(--radius-card)]">
              <p className="text-sm text-muted-foreground text-center">
                {t('terms.lastUpdated')} {t('terms.lastUpdatedDate')}<br />
                {t('terms.companyName')}
              </p>
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
