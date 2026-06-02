import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { fadeUp } from '../../utils/animation';
import { Share2, Scan } from 'lucide-react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import { EasyToUse } from '../../components/EasyToUse';
import { SEO } from '../../components/SEO';
const qrHero = '/assets/images/qr-pay.jpeg';
const qrFeature = '/assets/images/topup-1.png';

export function QrPay() {
  const { t } = useTranslation();
  const [qrTab, setQrTab] = useState(0);

  return (
    <>
    <SEO title="QR Pay" description="Pay with QR code via MytelPay..." canonicalPath="/services/qr-pay" />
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
          <img src={qrHero} className="w-full" alt="QR Pay" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-8 md:p-12 text-white">
            <div className="inline-block px-4 py-1.5 mb-3 text-xs font-semibold tracking-wider uppercase bg-white/20 backdrop-blur-sm rounded-full">
              {t('qrPay.heroTitle')}
            </div>
            <h2 className="text-3xl md:text-4xl font-bold">{t('qrPay.heroTitle')}</h2>
          </div>
        </motion.div>

        <div className="flex justify-center w-full">
          <Tabs
            value={qrTab}
            onChange={(_, v) => setQrTab(v)}
            textColor="inherit"
            sx={{
              '& .MuiTabs-indicator': { backgroundColor: '#D93079' },
              '& .MuiTab-root': {
                textTransform: 'none',
                fontWeight: 600,
                fontSize: '0.95rem',
                color: '#6b7280',
                '&.Mui-selected': { color: '#D93079' },
              },
            }}
          >
            <Tab label="Pay with QR" />
            <Tab label="Receive money with QR" />
          </Tabs>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="container px-5 pt-16 pb-8 mx-auto"
        >
          <div className="text-center max-w-2xl mx-auto mb-4">
            <span className="inline-block px-4 py-1 mb-4 text-sm font-semibold text-primary bg-primary/10 rounded-full">{t('qrPay.title')}</span>
            <h2 className="text-3xl font-bold text-gray-900">{t('qrPay.title')}</h2>
            <p className="mt-4 text-lg text-gray-600 leading-relaxed">{t('qrPay.description')}</p>
          </div>

          <div className="flex pt-6 space-x-16 items-center">
            <div className="flex-none relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-purple-200/50 rounded-2xl blur-xl" />
              <div className="relative bg-gradient-to-br from-white to-gray-50 p-4 rounded-2xl shadow-lg">
                <img src={qrFeature} className="w-72 rounded-xl" alt="" />
              </div>
            </div>
            <div className="flex-1 space-y-10">
              {qrTab === 0 && (
                <div className="flex items-start space-x-5">
                  <div className="flex-none w-12 h-12 flex items-center justify-center bg-gradient-to-br from-primary to-purple-500 rounded-xl shadow-lg shadow-primary/30">
                    <Scan className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{t('qrPay.scanTitle')}</h3>
                    <p className="mt-2 text-gray-600 leading-relaxed">{t('qrPay.scanDesc')}</p>
                  </div>
                </div>
              )}
              {qrTab === 1 && (
                <div className="flex items-start space-x-5">
                  <div className="flex-none w-12 h-12 flex items-center justify-center bg-gradient-to-br from-blue-500 to-cyan-400 rounded-xl shadow-lg shadow-blue-200">
                    <Share2 className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{t('qrPay.shareTitle')}</h3>
                    <p className="mt-2 text-gray-600 leading-relaxed">{t('qrPay.shareDesc')}</p>
                  </div>
                </div>
              )}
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
            <span className="inline-block px-4 py-1 mb-3 text-sm font-semibold text-primary bg-primary/10 rounded-full">{t('qrPay.instructionTitle')}</span>
            <h2 className="text-3xl font-bold text-gray-900">{t('qrPay.instructionTitle')}</h2>
          </div>
          <EasyToUse service="qr" />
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
          <img src={qrHero} className="w-full" alt="QR Pay" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-6 text-white">
            <div className="inline-block px-3 py-1 mb-2 text-xs font-semibold tracking-wider uppercase bg-white/20 backdrop-blur-sm rounded-full">
              {t('qrPay.heroTitle')}
            </div>
            <h2 className="text-2xl font-bold">{t('qrPay.heroTitle')}</h2>
          </div>
        </motion.div>

        <div className="flex justify-center w-full">
          <Tabs
            value={qrTab}
            onChange={(_, v) => setQrTab(v)}
            textColor="inherit"
            sx={{
              '& .MuiTabs-indicator': { backgroundColor: '#D93079' },
              '& .MuiTab-root': {
                textTransform: 'none',
                fontWeight: 600,
                fontSize: '0.85rem',
                color: '#6b7280',
                '&.Mui-selected': { color: '#D93079' },
              },
            }}
          >
            <Tab label="Pay with QR" />
            <Tab label="Receive money with QR" />
          </Tabs>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="text-center py-10"
        >
          <span className="inline-block px-4 py-1 mb-3 text-sm font-semibold text-primary bg-primary/10 rounded-full">{t('qrPay.title')}</span>
          <h2 className="text-2xl font-bold text-gray-900 px-4">{t('qrPay.title')}</h2>
          <p className="mt-3 text-base text-gray-600 px-4">{t('qrPay.description')}</p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="container flex px-5 space-x-5"
        >
          <div className="flex-none relative">
            <div className="absolute -inset-2 bg-gradient-to-r from-primary/20 to-purple-200/50 rounded-2xl blur-md" />
            <div className="relative bg-gradient-to-br from-white to-gray-50 p-3 rounded-xl shadow-md">
              <img src={qrFeature} className="w-40 rounded-lg" alt="" />
            </div>
          </div>
          <div className="flex-1 space-y-6">
            {qrTab === 0 && (
              <div className="flex items-start space-x-3">
                <div className="flex-none w-10 h-10 flex items-center justify-center bg-gradient-to-br from-primary to-purple-500 rounded-lg shadow-md shadow-primary/20">
                  <Scan className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900">{t('qrPay.scanTitle')}</h3>
                  <p className="mt-1 text-sm text-gray-600">{t('qrPay.scanDesc')}</p>
                </div>
              </div>
            )}
            {qrTab === 1 && (
              <div className="flex items-start space-x-3">
                <div className="flex-none w-10 h-10 flex items-center justify-center bg-gradient-to-br from-blue-500 to-cyan-400 rounded-lg shadow-md shadow-blue-200">
                  <Share2 className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900">{t('qrPay.shareTitle')}</h3>
                  <p className="mt-1 text-sm text-gray-600">{t('qrPay.shareDesc')}</p>
                </div>
              </div>
            )}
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
            <span className="inline-block px-4 py-1 mb-2 text-sm font-semibold text-primary bg-primary/10 rounded-full">{t('qrPay.instructionTitle')}</span>
            <h2 className="text-2xl font-bold text-gray-900">{t('qrPay.instructionTitle')}</h2>
          </div>
          <EasyToUse service="qr" />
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
          <img src={qrHero} className="w-full" alt="QR Pay" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-5 text-white">
            <div className="inline-block px-3 py-1 mb-2 text-xs font-semibold tracking-wider uppercase bg-white/20 backdrop-blur-sm rounded-full">
              {t('qrPay.heroTitle')}
            </div>
            <p className="text-xl font-bold">{t('qrPay.heroTitle')}</p>
          </div>
        </motion.div>

        <div className="flex justify-center w-full">
          <Tabs
            value={qrTab}
            onChange={(_, v) => setQrTab(v)}
            textColor="inherit"
            sx={{
              '& .MuiTabs-indicator': { backgroundColor: '#D93079' },
              '& .MuiTab-root': {
                textTransform: 'none',
                fontWeight: 600,
                fontSize: '0.75rem',
                color: '#6b7280',
                '&.Mui-selected': { color: '#D93079' },
                minHeight: 48,
              },
            }}
          >
            <Tab label="Pay with QR" />
            <Tab label="Receive money with QR" />
          </Tabs>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="text-center py-8"
        >
          <span className="inline-block px-3 py-0.5 mb-2 text-xs font-semibold text-primary bg-primary/10 rounded-full">{t('qrPay.title')}</span>
          <h2 className="text-xl font-bold text-gray-900 px-4">{t('qrPay.title')}</h2>
          <p className="mt-2 text-sm text-gray-600 px-4">{t('qrPay.description')}</p>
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
              <div className="absolute -inset-2 bg-gradient-to-r from-primary/20 to-purple-200/50 rounded-2xl blur-md" />
              <div className="relative bg-gradient-to-br from-white to-gray-50 p-3 rounded-xl shadow-md">
                <img src={qrFeature} className="w-48 rounded-lg" alt="" />
              </div>
            </div>
          </div>
          <div className="space-y-6">
            {qrTab === 0 && (
              <div className="flex items-start space-x-3">
                <div className="flex-none w-10 h-10 flex items-center justify-center bg-gradient-to-br from-primary to-purple-500 rounded-lg shadow-md shadow-primary/20">
                  <Scan className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-gray-900">{t('qrPay.scanTitle')}</h3>
                  <p className="mt-1 text-sm text-gray-600 leading-relaxed">{t('qrPay.scanDesc')}</p>
                </div>
              </div>
            )}
            {qrTab === 1 && (
              <div className="flex items-start space-x-3">
                <div className="flex-none w-10 h-10 flex items-center justify-center bg-gradient-to-br from-blue-500 to-cyan-400 rounded-lg shadow-md shadow-blue-200">
                  <Share2 className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-gray-900">{t('qrPay.shareTitle')}</h3>
                  <p className="mt-1 text-sm text-gray-600 leading-relaxed">{t('qrPay.shareDesc')}</p>
                </div>
              </div>
            )}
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
            <span className="inline-block px-3 py-0.5 mb-2 text-xs font-semibold text-primary bg-primary/10 rounded-full">{t('qrPay.instructionTitle')}</span>
            <h2 className="text-lg font-bold text-gray-900">{t('qrPay.instructionTitle')}</h2>
          </div>
          <EasyToUse service="qr" />
        </motion.div>
      </div>
    </motion.div>
    </>
  );
}
