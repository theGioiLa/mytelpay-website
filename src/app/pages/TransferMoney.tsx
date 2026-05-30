import { Link, useLocation, useNavigate } from 'react-router';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Send, ShieldCheck, Gauge, Smartphone } from 'lucide-react';
import { motion } from 'motion/react';
import { fadeUp, slideLeft, slideRight } from '../utils/animation';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import { EasyToUse } from '../components/EasyToUse';
import transferHero from '@/assets/images/transfer-money.jpeg';
import transferFeature from '@/assets/images/transfer-money-1.png';

const serviceTabs = [
  { label: 'Transfer Money', route: '/services/transfer-money' },
  { label: 'QR Pay', route: '/services/qr-pay' },
  { label: 'Top Up', route: '/services/top-up' },
  { label: 'Games & Utility', route: '/services/games-utility' },
  { label: 'E-Commerce', route: '/services/e-commerce' },
];

export function TransferMoney() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const activeTab = serviceTabs.findIndex((tab) => tab.route === location.pathname);

  const advantages = [
    { icon: Gauge, label: t('transferMoney.quickTransfer') },
    { icon: Smartphone, label: t('transferMoney.easyOperation') },
    { icon: ShieldCheck, label: t('transferMoney.simpleProcess') },
    { icon: Send, label: t('transferMoney.phoneTransfer') },
  ];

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
          <img src={transferHero} alt="Transfer money" className="w-full" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-8 md:p-12 text-white">
            <div className="inline-block px-4 py-1.5 mb-3 text-xs font-semibold tracking-wider uppercase bg-white/20 backdrop-blur-sm rounded-full">
              {t('transferMoney.heroTitle')}
            </div>
            <h2 className="text-3xl md:text-4xl font-bold">{t('transferMoney.heroTitle')}</h2>
          </div>
        </motion.div>

        <Tabs
          value={activeTab}
          onChange={(_, index) => navigate(serviceTabs[index].route)}
          centered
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
          {serviceTabs.map((tab) => (
            <Tab key={tab.route} label={tab.label} />
          ))}
        </Tabs>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="container px-5 pt-16 pb-8 mx-auto"
        >
          <div className="text-center max-w-2xl mx-auto mb-4">
            <span className="inline-block px-4 py-1 mb-4 text-sm font-semibold text-primary bg-primary/10 rounded-full">{t('transferMoney.title')}</span>
            <h2 className="text-3xl font-bold text-gray-900">{t('transferMoney.title')}</h2>
            <p className="mt-4 text-lg text-gray-600 leading-relaxed">{t('transferMoney.description')}</p>
          </div>

          <div className="flex pt-6 space-x-16 items-center">
            <div className="flex-none relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-blue-200/50 rounded-2xl blur-xl" />
              <img src={transferFeature} className="relative w-80 rounded-2xl shadow-lg" alt="" />
            </div>
            <div className="flex-1 space-y-10">
              <div className="flex items-start space-x-5">
                <div className="flex-none w-12 h-12 flex items-center justify-center bg-gradient-to-br from-primary to-rose-500 rounded-xl shadow-lg shadow-primary/30">
                  <Send className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">{t('transferMoney.whyMytelpay')}</h3>
                  <p className="mt-2 text-gray-600 leading-relaxed">{t('transferMoney.whyMytelpayDesc')}</p>
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{t('transferMoney.advantages')}</h3>
                <div className="grid grid-cols-2 gap-4">
                  {advantages.map((adv, i) => (
                    <div key={i} className="flex items-center space-x-3 p-4 bg-gray-50 rounded-xl hover:bg-primary/5 transition-colors duration-300">
                      <div className="flex-none w-10 h-10 flex items-center justify-center bg-white rounded-lg shadow-sm">
                        <adv.icon className="w-5 h-5 text-primary" />
                      </div>
                      <span className="text-sm font-medium text-gray-700">{adv.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="py-10">
            <EasyToUse service="transfer" />
          </div>

          <Link to="/find-agents" className="group block">
            <div className="flex justify-between items-center p-6 bg-gradient-to-r from-primary/5 to-orange-50 border-2 border-primary/20 rounded-2xl hover:border-primary/40 hover:shadow-lg transition-all duration-300">
              <p className="text-lg font-semibold text-gray-800 group-hover:text-primary transition-colors duration-300">
                {t('transferMoney.feeDetail')}
              </p>
              <div className="flex-none w-12 h-12 flex items-center justify-center bg-white rounded-full shadow-md group-hover:shadow-lg group-hover:-translate-y-0.5 transition-all duration-300">
                <ArrowRight className="w-6 h-6 text-primary group-hover:translate-x-1 transition-transform duration-300" />
              </div>
            </div>
          </Link>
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
          <img src={transferHero} alt="Transfer money" className="w-full" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-6 text-white">
            <div className="inline-block px-3 py-1 mb-2 text-xs font-semibold tracking-wider uppercase bg-white/20 backdrop-blur-sm rounded-full">
              {t('transferMoney.heroTitle')}
            </div>
            <h2 className="text-2xl font-bold">{t('transferMoney.heroTitle')}</h2>
          </div>
        </motion.div>

        <Tabs
          value={activeTab}
          onChange={(_, index) => navigate(serviceTabs[index].route)}
          variant="scrollable"
          scrollButtons="auto"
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
          {serviceTabs.map((tab) => (
            <Tab key={tab.route} label={tab.label} />
          ))}
        </Tabs>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="container px-5 pt-10 mx-auto"
        >
          <div className="text-center mb-4">
            <span className="inline-block px-4 py-1 mb-3 text-sm font-semibold text-primary bg-primary/10 rounded-full">{t('transferMoney.title')}</span>
            <h2 className="text-2xl font-bold text-gray-900">{t('transferMoney.title')}</h2>
            <p className="mt-3 text-base text-gray-600">{t('transferMoney.description')}</p>
          </div>

          <div className="container flex space-x-4 mt-6">
            <div className="flex-none relative">
              <div className="absolute -inset-2 bg-gradient-to-r from-primary/20 to-blue-200/50 rounded-2xl blur-md" />
              <img src={transferFeature} className="relative w-44 h-56 object-cover rounded-xl shadow-md" alt="" />
            </div>
            <div className="flex-1 space-y-5">
              <div className="flex items-start space-x-3">
                <div className="flex-none w-10 h-10 flex items-center justify-center bg-gradient-to-br from-primary to-rose-500 rounded-lg shadow-md shadow-primary/20">
                  <Send className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-gray-900">{t('transferMoney.whyMytelpay')}</h3>
                  <p className="mt-1 text-sm text-gray-600">{t('transferMoney.whyMytelpayDesc')}</p>
                </div>
              </div>
              <div>
                <h3 className="text-base font-bold text-gray-900 mb-3">{t('transferMoney.advantages')}</h3>
                <div className="space-y-2">
                  {advantages.map((adv, i) => (
                    <div key={i} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-xl">
                      <div className="flex-none w-8 h-8 flex items-center justify-center bg-white rounded-lg shadow-sm">
                        <adv.icon className="w-4 h-4 text-primary" />
                      </div>
                      <span className="text-sm font-medium text-gray-700">{adv.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="py-8">
            <EasyToUse service="transfer" />
          </div>

          <Link to="/find-agents" className="group block pb-8">
            <div className="flex justify-between items-center p-5 bg-gradient-to-r from-primary/5 to-orange-50 border-2 border-primary/20 rounded-xl hover:border-primary/40 hover:shadow-md transition-all duration-300">
              <p className="text-sm font-semibold text-gray-800 group-hover:text-primary transition-colors duration-300">
                {t('transferMoney.feeDetail')}
              </p>
              <div className="flex-none w-10 h-10 flex items-center justify-center bg-white rounded-full shadow-sm">
                <ArrowRight className="w-5 h-5 text-primary group-hover:translate-x-1 transition-transform duration-300" />
              </div>
            </div>
          </Link>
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
          <img src={transferHero} alt="Transfer money" className="w-full" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-5 text-white">
            <div className="inline-block px-3 py-1 mb-2 text-xs font-semibold tracking-wider uppercase bg-white/20 backdrop-blur-sm rounded-full">
              {t('transferMoney.heroTitle')}
            </div>
            <p className="text-xl font-bold">{t('transferMoney.heroTitle')}</p>
          </div>
        </motion.div>

        <Tabs
          value={activeTab}
          onChange={(_, index) => navigate(serviceTabs[index].route)}
          variant="scrollable"
          scrollButtons="auto"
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
          {serviceTabs.map((tab) => (
            <Tab key={tab.route} label={tab.label} />
          ))}
        </Tabs>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="container px-5 pt-8 mx-auto"
        >
          <div className="text-center mb-4">
            <span className="inline-block px-3 py-0.5 mb-2 text-xs font-semibold text-primary bg-primary/10 rounded-full">{t('transferMoney.title')}</span>
            <h2 className="text-xl font-bold text-gray-900">{t('transferMoney.title')}</h2>
            <p className="mt-2 text-sm text-gray-600">{t('transferMoney.description')}</p>
          </div>

          <div className="mt-6">
            <div className="flex justify-center mb-6">
              <div className="relative">
                <div className="absolute -inset-2 bg-gradient-to-r from-primary/20 to-blue-200/50 rounded-2xl blur-md" />
                <img src={transferFeature} className="relative w-48 rounded-xl shadow-md" alt="" />
              </div>
            </div>
            <div className="space-y-5">
              <div className="flex items-start space-x-3">
                <div className="flex-none w-10 h-10 flex items-center justify-center bg-gradient-to-br from-primary to-rose-500 rounded-lg shadow-md shadow-primary/20">
                  <Send className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-900">{t('transferMoney.whyMytelpay')}</h3>
                  <p className="mt-1 text-xs text-gray-600">{t('transferMoney.whyMytelpayDesc')}</p>
                </div>
              </div>
              <div>
                <h3 className="text-sm font-bold text-gray-900 mb-3">{t('transferMoney.advantages')}</h3>
                <div className="space-y-2">
                  {advantages.map((adv, i) => (
                    <div key={i} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-xl">
                      <div className="flex-none w-8 h-8 flex items-center justify-center bg-white rounded-lg shadow-sm">
                        <adv.icon className="w-4 h-4 text-primary" />
                      </div>
                      <span className="text-xs font-medium text-gray-700">{adv.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="py-8">
            <EasyToUse service="transfer" />
          </div>

          <Link to="/find-agents" className="group block pb-8">
            <div className="flex justify-between items-center p-4 bg-gradient-to-r from-primary/5 to-orange-50 border-2 border-primary/20 rounded-xl hover:border-primary/40 transition-all duration-300">
              <p className="text-xs font-semibold text-gray-800 group-hover:text-primary transition-colors duration-300">
                {t('transferMoney.feeDetail')}
              </p>
              <div className="flex-none w-8 h-8 flex items-center justify-center bg-white rounded-full shadow-sm">
                <ArrowRight className="w-4 h-4 text-primary" />
              </div>
            </div>
          </Link>
        </motion.div>
      </div>
    </motion.div>
  );
}
