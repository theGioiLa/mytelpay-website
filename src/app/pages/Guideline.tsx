import { motion } from 'motion/react';
import { fadeUp } from '../utils/animation';
import { FileText, UserPlus, Wallet, CreditCard, Send, AlertCircle } from 'lucide-react';

export function Guideline() {
  const guidelineCategories = [
    {
      icon: UserPlus,
      title: 'Account Registration',
      description: 'Learn how to create and verify your MytelPay account',
      status: 'available'
    },
    {
      icon: FileText,
      title: 'General Guidelines',
      description: 'Basic information about using MytelPay services',
      status: 'available'
    },
    {
      icon: CreditCard,
      title: 'Bill Payment',
      description: 'Step-by-step guide for paying utility bills',
      status: 'coming-soon'
    },
    {
      icon: Wallet,
      title: 'Cash-in / Cash-out',
      description: 'How to add and withdraw money from your wallet',
      status: 'coming-soon'
    },
    {
      icon: Send,
      title: 'Transfer Money',
      description: 'Guide for sending money to other users',
      status: 'coming-soon'
    }
  ];

  const registrationSteps = [
    {
      step: 1,
      title: 'Download the App',
      description: 'Download MytelPay from App Store or Google Play Store, or visit https://onelink.to/mytelpayeuv2'
    },
    {
      step: 2,
      title: 'Create Account',
      description: 'Tap "Create Account" and enter your mobile phone number'
    },
    {
      step: 3,
      title: 'Verify Phone',
      description: 'Enter the OTP code sent to your phone number'
    },
    {
      step: 4,
      title: 'Set Up Profile',
      description: 'Fill in your personal information (name, date of birth)'
    },
    {
      step: 5,
      title: 'Create PIN',
      description: 'Set a 6-digit PIN to secure your account'
    },
    {
      step: 6,
      title: 'Complete Setup',
      description: 'Your account is ready! Start by verifying your KYC to unlock higher limits'
    }
  ];

  const generalTips = [
    {
      title: 'Keep Your PIN Secure',
      description: 'Never share your PIN with anyone. MytelPay staff will never ask for your PIN.'
    },
    {
      title: 'Enable Biometric Login',
      description: 'Use fingerprint or face recognition for faster and more secure login.'
    },
    {
      title: 'Verify KYC Early',
      description: 'Complete KYC verification to enjoy higher transaction limits and all features.'
    },
    {
      title: 'Check Transaction Details',
      description: 'Always verify recipient information and amounts before confirming transactions.'
    },
    {
      title: 'Keep App Updated',
      description: 'Regularly update the MytelPay app to access new features and security improvements.'
    },
    {
      title: 'Contact Support if Needed',
      description: 'If you face any issues, contact our 24/7 support at 999 or 09688000999.'
    }
  ];

  return (
    <div className="w-full">
      <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="relative overflow-hidden" style={{ background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%)' }}>
        <div className="container mx-auto px-4 py-16 md:py-24">
          <div className="max-w-3xl mx-auto text-center text-white">
            <FileText className="h-16 w-16 mx-auto mb-6" />
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Guidelines</h1>
            <p className="text-lg text-white/90">
              Step-by-step guides to help you make the most of MytelPay
            </p>
          </div>
        </div>
      </motion.section>

      <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center">Guideline Categories</h2>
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
                        Coming Soon
                      </span>
                    )}
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{category.title}</h3>
                  <p className="text-sm text-muted-foreground">{category.description}</p>
                </div>
              ))}
            </div>

            <div className="bg-muted/30 rounded-[var(--radius-xl)] p-8 mb-16">
              <h2 className="text-3xl font-bold mb-8 text-center">Account Registration Guide</h2>
              <div className="space-y-6">
                {registrationSteps.map((step, index) => (
                  <div key={index} className="flex gap-6 items-start">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full flex-shrink-0 font-bold text-xl text-white" style={{ backgroundColor: 'var(--primary)' }}>
                      {step.step}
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
              <h2 className="text-3xl font-bold mb-8 text-center">General Tips & Best Practices</h2>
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
                  <h3 className="font-semibold mb-2">Need More Help?</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    For detailed guides and video tutorials, visit our app or contact our support team.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href="https://onelink.to/mytelpayeuv2"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center px-4 py-2 rounded-lg text-sm font-medium text-white transition-all duration-300 hover:scale-105"
                      style={{ backgroundColor: 'var(--primary)' }}
                    >
                      Open App
                    </a>
                    <a
                      href="tel:999"
                      className="inline-flex items-center justify-center px-4 py-2 rounded-lg text-sm font-medium border border-border bg-card hover:bg-muted transition-all"
                    >
                      Call Support
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
