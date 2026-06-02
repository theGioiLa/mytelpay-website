import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Zap, Wifi, Satellite, Tv, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { fadeUp } from '../utils/animation';
import { EasyToUse } from '../components/EasyToUse';
import { SEO } from '../components/SEO';
const paymentBillingImg = '/assets/images/payment-billing.jpeg';

type ServiceKey = 'electricity' | 'ftth' | 'skynet' | 'tv360';

const services: { label: string; key: ServiceKey; icon: React.ComponentType<{ className?: string }> }[] = [
  { label: 'ELECTRICITY', key: 'electricity', icon: Zap },
  { label: 'FTTH', key: 'ftth', icon: Wifi },
  { label: 'SKYNET', key: 'skynet', icon: Satellite },
  { label: 'TV360', key: 'tv360', icon: Tv },
];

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
  const { t } = useTranslation();
  return (
    <button
      onClick={onClick}
      className={`group flex items-center space-x-4 rounded-xl shadow-md hover:shadow-xl w-60 transition-all duration-300 hover:-translate-y-1 border-2 ${
        active
          ? 'bg-[var(--primary-soft)] text-gray-700 border-primary'
          : 'bg-white text-gray-700 border-transparent hover:border-primary/30 hover:bg-[var(--primary-soft)]/60'
      }`}
    >
      <div className="flex-none h-20 w-20 flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 rounded-l-xl">
        <Icon className="w-8 h-8 text-primary transition-transform duration-300 group-hover:scale-110" />
      </div>
      <span className="text-base font-semibold transition-colors duration-300">
        {t(`paymentBilling.${label.toLowerCase().replace('+', 'plus')}`)}
      </span>
      <ChevronRight className={`w-5 h-5 ml-auto transition-colors duration-300 ${
        active ? 'text-primary' : 'text-gray-300'
      }`} />
    </button>
  );
}

export function PaymentBilling() {
  const { t } = useTranslation();
  const [activeService, setActiveService] = useState<ServiceKey>('electricity');

  const sectionTitleKey = `paymentBilling.${activeService}SectionTitle`;
  const sectionDescKey = `paymentBilling.${activeService}SectionDesc`;

  const renderServiceButtons = () =>
    services.map((s) => (
      <ServiceButton
        key={s.key}
        label={s.label}
        icon={s.icon}
        active={activeService === s.key}
        onClick={() => setActiveService(s.key)}
      />
    ));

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
            <h2 className="text-3xl md:text-4xl font-bold">{t('paymentBilling.payBillsTitle')}</h2>
          </div>
        </motion.div>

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

          <motion.div
            key={activeService}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="max-w-3xl mx-auto text-center pb-6"
          >
            <span className="inline-block px-4 py-1 mb-3 text-sm font-semibold text-primary bg-primary/10 rounded-full">{t(sectionTitleKey)}</span>
            <h2 className="text-3xl font-bold text-gray-900">{t(sectionTitleKey)}</h2>
            <p className="mt-4 text-lg text-gray-600 leading-relaxed">{t(sectionDescKey)}</p>
          </motion.div>
        </motion.div>

        <motion.div
          key={activeService}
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
          <EasyToUse service={activeService} />
        </motion.div>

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
            <h2 className="text-2xl font-bold">{t('paymentBilling.payBillsTitle')}</h2>
          </div>
        </motion.div>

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
                {services.slice(0, 2).map((s) => (
                  <ServiceButton
                    key={s.key}
                    label={s.label}
                    icon={s.icon}
                    active={activeService === s.key}
                    onClick={() => setActiveService(s.key)}
                  />
                ))}
              </div>
              <div className="flex gap-3">
                {services.slice(2, 4).map((s) => (
                  <ServiceButton
                    key={s.key}
                    label={s.label}
                    icon={s.icon}
                    active={activeService === s.key}
                    onClick={() => setActiveService(s.key)}
                  />
                ))}
              </div>
            </div>
          </div>

          <motion.div
            key={activeService}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="max-w-2xl mx-auto text-center pb-4"
          >
            <span className="inline-block px-4 py-1 mb-2 text-sm font-semibold text-primary bg-primary/10 rounded-full">{t(sectionTitleKey)}</span>
            <h2 className="text-xl font-bold text-gray-900">{t(sectionTitleKey)}</h2>
            <p className="mt-3 text-base text-gray-600">{t(sectionDescKey)}</p>
          </motion.div>
        </motion.div>

        <motion.div
          key={activeService}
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
          <EasyToUse service={activeService} />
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
            <p className="text-xl font-bold">{t('paymentBilling.payBillsTitle')}</p>
          </div>
        </motion.div>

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
              {services.map((s) => (
                <ServiceButton
                  key={s.key}
                  label={s.label}
                  icon={s.icon}
                  active={activeService === s.key}
                  onClick={() => setActiveService(s.key)}
                />
              ))}
            </div>
          </div>

          <motion.div
            key={activeService}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center pb-4"
          >
            <span className="inline-block px-3 py-0.5 mb-2 text-xs font-semibold text-primary bg-primary/10 rounded-full">{t(sectionTitleKey)}</span>
            <h2 className="text-lg font-bold text-gray-900">{t(sectionTitleKey)}</h2>
            <p className="mt-2 text-sm text-gray-600 leading-relaxed">{t(sectionDescKey)}</p>
          </motion.div>
        </motion.div>

        <motion.div
          key={activeService}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="py-8"
        >
          <div className="text-center mb-6">
            <span className="inline-block px-3 py-0.5 mb-2 text-xs font-semibold text-primary bg-primary/10 rounded-full">{t('paymentBilling.instructionTitle')}</span>
            <h2 className="text-lg font-bold text-gray-900">{t('paymentBilling.instructionTitle')}</h2>
          </div>
          <EasyToUse service={activeService} />
        </motion.div>
      </div>
    </motion.div>
    </>
  );
}
