import { motion } from 'motion/react';
import { fadeUp } from '../utils/animation';
import { FileText, AlertCircle } from 'lucide-react';

export function Terms() {
  const accountLevels = [
    {
      level: 'Level 1',
      type: 'Individual',
      kyc: 'ID evidence required on request (NRC preferred; driver\'s license/passport alternative)',
      dailyLimit: '100,000 MMK',
      monthlyLimit: '2,500,000 MMK',
      maxBalance: '400,000 MMK'
    },
    {
      level: 'Level 2',
      type: 'Individual',
      kyc: 'SIM registration or ID verification (NRC preferred; driver\'s license/passport alternative)',
      dailyLimit: '1,000,000 MMK',
      monthlyLimit: '25,000,000 MMK',
      maxBalance: '2,000,000 MMK'
    },
    {
      level: 'Level 3',
      type: 'Registered Business',
      kyc: 'Business registration + supporting account/business documents',
      dailyLimit: '2,000,000 MMK',
      monthlyLimit: '50,000,000 MMK',
      maxBalance: '20,000,000 MMK'
    }
  ];

  return (
    <div className="w-full">
      <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="relative overflow-hidden" style={{ background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%)' }}>
        <div className="container mx-auto px-4 py-16 md:py-24">
          <div className="max-w-3xl mx-auto text-center text-white">
            <FileText className="h-16 w-16 mx-auto mb-6" />
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Terms & Conditions</h1>
            <p className="text-lg text-white/90">
              Please read these terms carefully before using MytelPay services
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
                  <h3 className="font-semibold mb-2">Important Notice</h3>
                  <p className="text-sm text-muted-foreground">
                    By using MytelPay services, you agree to these terms and conditions. Please review them carefully.
                  </p>
                </div>
              </div>
            </div>

            <div className="prose prose-lg max-w-none space-y-8">
              <section>
                <h2 className="text-2xl font-bold mb-4">1. Eligibility</h2>
                <p className="text-muted-foreground">
                  Users must be legally eligible to use MytelPay services. Individuals must be at least 18 years old,
                  or have legal guardian consent for minors. Organizations must be duly formed and operating under Myanmar law.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">2. Account Levels and Limits</h2>
                <p className="text-muted-foreground mb-6">
                  MytelPay offers three account levels with different transaction limits and KYC requirements:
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
                            <span className="font-medium">Daily Limit:</span>
                            <p className="text-muted-foreground">{level.dailyLimit}</p>
                          </div>
                          <div>
                            <span className="font-medium">Monthly Limit:</span>
                            <p className="text-muted-foreground">{level.monthlyLimit}</p>
                          </div>
                          <div>
                            <span className="font-medium">Max Balance:</span>
                            <p className="text-muted-foreground">{level.maxBalance}</p>
                          </div>
                        </div>
                        <div className="pt-2 border-t border-border mt-3">
                          <span className="font-medium">KYC Requirements:</span>
                          <p className="text-muted-foreground">{level.kyc}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">3. Use of Services</h2>
                <p className="text-muted-foreground">
                  MytelPay services include cash-in, cash-out, transfers, bill payment, merchant payment, and top-up.
                  Registration requires a phone number and KYC identity details. Users warrant the accuracy and freshness
                  of provided data. The provider may request additional evidence at any time for AML/CFT compliance.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">4. Transaction Processing</h2>
                <p className="text-muted-foreground">
                  Users authorize transaction records and instructions linked to account credentials. Processing may be
                  delayed or failed due to system, network, or partner dependencies. The provider may request identity
                  confirmation or reject/suspend instructions under defined risk/compliance conditions.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">5. Fees</h2>
                <p className="text-muted-foreground">
                  Fees are applied per published fee schedule. Fee changes may be notified in advance subject to
                  regulatory/emergency constraints. The provider may debit your account for valid service fees and
                  related liabilities.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">6. Security Codes (OTP/PIN)</h2>
                <p className="text-muted-foreground">
                  Users are fully responsible for the secrecy and protection of credentials. Any suspected compromise
                  requires immediate report/reset action. Unauthorized usage risk is shifted to users where account
                  security duties are breached.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">7. Complaint Handling</h2>
                <p className="text-muted-foreground mb-4">
                  Complaints should be submitted within 30 days from the transaction date. Late submissions beyond that
                  period may be rejected. Initial handling target is within 5 business days. If unresolved, follow-up
                  handling may extend up to 10 additional business days with notice.
                </p>
                <p className="text-muted-foreground">
                  For complaints, contact our customer care hotline at 999 or 09688000999.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">8. Limitation of Liability</h2>
                <p className="text-muted-foreground">
                  Broad exclusion/limitation for indirect, consequential, technical/network, third-party, force-majeure,
                  and user-input errors. Liability carve-outs generally tied to severe negligence/intent as applicable.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">9. Termination</h2>
                <p className="text-muted-foreground mb-4">
                  The provider may terminate or suspend accounts for inactivity, invalid information, suspicious behavior,
                  or other policy/legal grounds. Users may request formal account closure following the prescribed process.
                </p>
                <p className="text-muted-foreground">
                  Note: App uninstall alone does not close your wallet account. Formal closure requires a request and
                  balance handling per policy/regulatory instruction.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">10. Dispute Resolution</h2>
                <p className="text-muted-foreground">
                  These terms are governed by Myanmar law. Disputes are subject to arbitration in Yangon under the
                  Myanmar Arbitration Law (2016) framework, with hearing language in English.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">11. Changes to Terms</h2>
                <p className="text-muted-foreground">
                  These terms may be updated from time to time. Continued use of MytelPay services implies acceptance
                  of updated terms.
                </p>
              </section>
            </div>

            <div className="mt-12 p-6 bg-muted/30 rounded-[var(--radius-card)]">
              <p className="text-sm text-muted-foreground text-center">
                Last updated: December 2025<br />
                Mytel Wallet International Myanmar Co, LTD
              </p>
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
