import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Zap, Wifi, Satellite, Tv, Timer, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { fadeUp } from '../utils/animation';
import { EasyToUse } from '../components/EasyToUse';
import paymentBillingImg from '@/assets/images/payment-billing.jpeg';
import topup1 from '@/assets/images/topup-1.png';

type ServiceKey = 'electricity' | 'ftth' | 'skynet' | 'canal';

const services: { label: string; key: ServiceKey; icon: React.ComponentType<{ className?: string }> }[] = [
  { label: 'ELECTRICITY', key: 'electricity', icon: Zap },
  { label: 'FTTH', key: 'ftth', icon: Wifi },
  { label: 'SKYNET', key: 'skynet', icon: Satellite },
  { label: 'CANAL+', key: 'canal', icon: Tv },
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

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="flex pt-6 pb-16 space-x-16 items-center"
          >
            <div className="flex-none relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-amber-200/50 rounded-2xl blur-xl" />
              <img src={topup1} className="relative w-80 rounded-2xl shadow-lg" alt="" />
            </div>
            <div className="flex-1 space-y-10">
              <div className="flex items-start space-x-5">
                <div className="flex-none w-12 h-12 flex items-center justify-center bg-gradient-to-br from-primary to-amber-500 rounded-xl shadow-lg shadow-primary/30">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">{t('paymentBilling.simpleProcess')}</h3>
                  <p className="mt-2 text-gray-600 leading-relaxed">{t('paymentBilling.simpleProcessDesc')}</p>
                </div>
              </div>
              <div className="flex items-start space-x-5">
                <div className="flex-none w-12 h-12 flex items-center justify-center bg-gradient-to-br from-green-500 to-emerald-400 rounded-xl shadow-lg shadow-green-200">
                  <Timer className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">{t('paymentBilling.fastPayment')}</h3>
                  <p className="mt-2 text-gray-600 leading-relaxed">{t('paymentBilling.fastPaymentDesc')}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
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

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="flex pt-4 pb-10 space-x-6 items-center"
          >
            <div className="flex-none relative">
              <div className="absolute -inset-2 bg-gradient-to-r from-primary/20 to-amber-200/50 rounded-2xl blur-md" />
              <img src={topup1} className="relative w-44 rounded-xl shadow-md" alt="" />
            </div>
            <div className="flex-1 space-y-5">
              <div className="flex items-start space-x-3">
                <div className="flex-none w-10 h-10 flex items-center justify-center bg-gradient-to-br from-primary to-amber-500 rounded-lg shadow-md shadow-primary/20">
                  <Zap className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-gray-900">{t('paymentBilling.simpleProcess')}</h3>
                  <p className="mt-1 text-sm text-gray-600">{t('paymentBilling.simpleProcessDesc')}</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="flex-none w-10 h-10 flex items-center justify-center bg-gradient-to-br from-green-500 to-emerald-400 rounded-lg shadow-md shadow-green-200">
                  <Timer className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-gray-900">{t('paymentBilling.fastPayment')}</h3>
                  <p className="mt-1 text-sm text-gray-600">{t('paymentBilling.fastPaymentDesc')}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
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

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="pb-8"
          >
            <div className="flex justify-center mb-6">
              <div className="relative">
                <div className="absolute -inset-2 bg-gradient-to-r from-primary/20 to-amber-200/50 rounded-2xl blur-md" />
                <img src={topup1} className="relative w-48 rounded-xl shadow-md" alt="" />
              </div>
            </div>
            <div className="space-y-5 px-4">
              <div className="flex items-start space-x-3">
                <div className="flex-none w-10 h-10 flex items-center justify-center bg-gradient-to-br from-primary to-amber-500 rounded-lg shadow-md shadow-primary/20">
                  <Zap className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-900">{t('paymentBilling.simpleProcess')}</h3>
                  <p className="mt-1 text-xs text-gray-600">{t('paymentBilling.simpleProcessDesc')}</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="flex-none w-10 h-10 flex items-center justify-center bg-gradient-to-br from-green-500 to-emerald-400 rounded-lg shadow-md shadow-green-200">
                  <Timer className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-900">{t('paymentBilling.fastPayment')}</h3>
                  <p className="mt-1 text-xs text-gray-600">{t('paymentBilling.fastPaymentDesc')}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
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
  );
}
