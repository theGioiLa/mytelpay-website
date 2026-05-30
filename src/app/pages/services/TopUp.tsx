import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { fadeUp } from '../../utils/animation';
import { Zap, Gift, Smartphone, Users } from 'lucide-react';
import { EasyToUse } from '../../components/EasyToUse';
import topupHero from '@/assets/images/topup.jpeg';
import topupFeature from '@/assets/images/topup-1.png';
import mytelLogo from '@/assets/images/mytel.png';
import mecLogo from '@/assets/images/mectel.png';
import mptLogo from '@/assets/images/mpt.png';
import ooredooLogo from '@/assets/images/ooredoo.png';
import telenorLogo from '@/assets/images/telenor.png';

const operators = [
  { label: 'Mytel', logo: mytelLogo },
  { label: 'MEC', logo: mecLogo },
  { label: 'MPT', logo: mptLogo },
  { label: 'Ooredoo', logo: ooredooLogo },
  { label: 'Telenor', logo: telenorLogo },
];

function OpBtn({ label, logo }: { label: string; logo: string }) {
  return (
    <div className="group flex items-center space-x-4 bg-white border-2 border-transparent rounded-xl shadow-md hover:shadow-xl w-60 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:bg-[var(--primary-soft)]/60 cursor-default">
      <div className="flex-none h-20 w-20 flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 rounded-l-xl">
        <img src={logo} className="h-12 object-contain transition-transform duration-300 group-hover:scale-110" alt={label} />
      </div>
      <span className="text-base font-semibold text-gray-700">{label}</span>
    </div>
  );
}

export function TopUp() {
  const { t } = useTranslation();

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
          <img src={topupHero} className="w-full" alt="Top Up" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-8 md:p-12 text-white">
            <div className="inline-block px-4 py-1.5 mb-3 text-xs font-semibold tracking-wider uppercase bg-white/20 backdrop-blur-sm rounded-full">
              {t('topUp.heroTitle')}
            </div>
            <h2 className="text-3xl md:text-4xl font-bold">{t('topUp.heroTitle')}</h2>
            <p className="mt-2 text-white/80">1st November 2020</p>
          </div>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="container px-5 pt-16 pb-8 mx-auto"
        >
          <div className="text-center max-w-2xl mx-auto">
            <span className="inline-block px-4 py-1 mb-4 text-sm font-semibold text-primary bg-primary/10 rounded-full">{t('topUp.title')}</span>
            <h2 className="text-3xl font-bold text-gray-900">{t('topUp.title')}</h2>
          </div>

          <div className="flex pt-12 space-x-16 items-center">
            <div className="flex-none relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-orange-200/50 rounded-2xl blur-xl" />
              <img src={topupFeature} className="relative w-80 rounded-2xl shadow-lg" alt="" />
            </div>
            <div className="flex-1 space-y-10">
              <div className="flex items-start space-x-5">
                <div className="flex-none w-12 h-12 flex items-center justify-center bg-gradient-to-br from-primary to-orange-500 rounded-xl shadow-lg shadow-primary/30">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">{t('topUp.speedTitle')}</h3>
                  <p className="mt-2 text-gray-600 leading-relaxed">{t('topUp.speedDesc')}</p>
                </div>
              </div>
              <div className="flex items-start space-x-5">
                <div className="flex-none w-12 h-12 flex items-center justify-center bg-gradient-to-br from-emerald-400 to-teal-500 rounded-xl shadow-lg shadow-emerald-200">
                  <Gift className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">{t('topUp.incentiveTitle')}</h3>
                  <p className="mt-2 text-gray-600 leading-relaxed">{t('topUp.incentiveDesc')}</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="bg-gradient-to-b from-gray-50 to-white py-14"
        >
          <div className="container px-5 mx-auto">
            <div className="text-center mb-10">
              <span className="inline-block px-4 py-1 mb-3 text-sm font-semibold text-primary bg-primary/10 rounded-full">{t('topUp.chooseService')}</span>
              <h2 className="text-3xl font-bold text-gray-900">{t('topUp.chooseService')}</h2>
            </div>
            <div className="flex justify-center gap-5 flex-wrap">
              {operators.map((op) => (
                <OpBtn key={op.label} {...op} />
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="py-14"
        >
          <div className="text-center mb-10">
            <span className="inline-block px-4 py-1 mb-3 text-sm font-semibold text-primary bg-primary/10 rounded-full">{t('topUp.instructionTitle')}</span>
            <h2 className="text-3xl font-bold text-gray-900">{t('topUp.instructionTitle')}</h2>
          </div>
          <EasyToUse service="topup" />
        </motion.div>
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
          <img src={topupHero} className="w-full" alt="Top Up" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-6 text-white">
            <div className="inline-block px-3 py-1 mb-2 text-xs font-semibold tracking-wider uppercase bg-white/20 backdrop-blur-sm rounded-full">
              {t('topUp.heroTitle')}
            </div>
            <h2 className="text-2xl font-bold">{t('topUp.heroTitle')}</h2>
            <p className="mt-1 text-white/80 text-sm">1st November 2020</p>
          </div>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="text-center py-10"
        >
          <span className="inline-block px-4 py-1 mb-3 text-sm font-semibold text-primary bg-primary/10 rounded-full">{t('topUp.title')}</span>
          <h2 className="text-2xl font-bold text-gray-900 px-4">{t('topUp.title')}</h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="container flex px-5 space-x-5"
        >
          <div className="flex-none relative">
            <div className="absolute -inset-2 bg-gradient-to-r from-primary/20 to-orange-200/50 rounded-2xl blur-md" />
            <img src={topupFeature} className="relative w-48 rounded-xl shadow-md" alt="" />
          </div>
          <div className="flex-1 space-y-6">
            <div className="flex items-start space-x-3">
              <div className="flex-none w-10 h-10 flex items-center justify-center bg-gradient-to-br from-primary to-orange-500 rounded-lg shadow-md shadow-primary/20">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900">{t('topUp.speedTitle')}</h3>
                <p className="mt-1 text-sm text-gray-600">{t('topUp.speedDesc')}</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="flex-none w-10 h-10 flex items-center justify-center bg-gradient-to-br from-emerald-400 to-teal-500 rounded-lg shadow-md shadow-emerald-200">
                <Gift className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900">{t('topUp.incentiveTitle')}</h3>
                <p className="mt-1 text-sm text-gray-600">{t('topUp.incentiveDesc')}</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="bg-gradient-to-b from-gray-50 to-white py-10 mt-8"
        >
          <div className="text-center mb-8">
            <span className="inline-block px-4 py-1 mb-2 text-sm font-semibold text-primary bg-primary/10 rounded-full">{t('topUp.chooseService')}</span>
            <h2 className="text-2xl font-bold text-gray-900">{t('topUp.chooseService')}</h2>
          </div>
          <div className="flex flex-col items-center space-y-4 px-4">
            <div className="flex space-x-4">
              {operators.slice(0, 2).map((op) => (
                <OpBtn key={op.label} {...op} />
              ))}
            </div>
            <div className="flex space-x-4">
              {operators.slice(2, 4).map((op) => (
                <OpBtn key={op.label} {...op} />
              ))}
            </div>
            <div className="flex">
              {operators.slice(4, 5).map((op) => (
                <OpBtn key={op.label} {...op} />
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="py-10"
        >
          <div className="text-center mb-8">
            <span className="inline-block px-4 py-1 mb-2 text-sm font-semibold text-primary bg-primary/10 rounded-full">{t('topUp.instructionTitle')}</span>
            <h2 className="text-2xl font-bold text-gray-900">{t('topUp.instructionTitle')}</h2>
          </div>
          <EasyToUse service="topup" />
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
          <img src={topupHero} className="w-full" alt="Top Up" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-5 text-white">
            <div className="inline-block px-3 py-1 mb-2 text-xs font-semibold tracking-wider uppercase bg-white/20 backdrop-blur-sm rounded-full">
              {t('topUp.heroTitle')}
            </div>
            <p className="text-xl font-bold">{t('topUp.heroTitle')}</p>
            <p className="mt-1 text-white/70 text-xs">1st November 2020</p>
          </div>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="text-center py-8"
        >
          <span className="inline-block px-3 py-0.5 mb-2 text-xs font-semibold text-primary bg-primary/10 rounded-full">{t('topUp.title')}</span>
          <h2 className="text-xl font-bold text-gray-900 px-4">{t('topUp.title')}</h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="px-4"
        >
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="absolute -inset-2 bg-gradient-to-r from-primary/20 to-orange-200/50 rounded-2xl blur-md" />
              <img src={topupFeature} className="relative w-56 rounded-xl shadow-md" alt="" />
            </div>
          </div>
          <div className="space-y-6">
            <div className="flex items-start space-x-3">
              <div className="flex-none w-10 h-10 flex items-center justify-center bg-gradient-to-br from-primary to-orange-500 rounded-lg shadow-md shadow-primary/20">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-base font-bold text-gray-900">{t('topUp.speedTitle')}</h3>
                <p className="mt-1 text-sm text-gray-600 leading-relaxed">{t('topUp.speedDesc')}</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="flex-none w-10 h-10 flex items-center justify-center bg-gradient-to-br from-emerald-400 to-teal-500 rounded-lg shadow-md shadow-emerald-200">
                <Gift className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-base font-bold text-gray-900">{t('topUp.incentiveTitle')}</h3>
                <p className="mt-1 text-sm text-gray-600 leading-relaxed">{t('topUp.incentiveDesc')}</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="bg-gradient-to-b from-gray-50 to-white py-8 mt-8"
        >
          <div className="text-center mb-6">
            <span className="inline-block px-3 py-0.5 mb-2 text-xs font-semibold text-primary bg-primary/10 rounded-full">{t('topUp.chooseService')}</span>
            <h2 className="text-lg font-bold text-gray-900">{t('topUp.chooseService')}</h2>
          </div>
          <div className="flex flex-col items-center space-y-3 px-4">
            {operators.map((op) => (
              <OpBtn key={op.label} {...op} />
            ))}
          </div>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="py-8"
        >
          <div className="text-center mb-6">
            <span className="inline-block px-3 py-0.5 mb-2 text-xs font-semibold text-primary bg-primary/10 rounded-full">{t('topUp.instructionTitle')}</span>
            <h2 className="text-lg font-bold text-gray-900">{t('topUp.instructionTitle')}</h2>
          </div>
          <EasyToUse service="topup" />
        </motion.div>
      </div>
    </motion.div>
  );
}
