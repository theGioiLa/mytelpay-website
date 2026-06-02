import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { SEO } from '../../components/SEO';

export function ECommerce() {
  const { t } = useTranslation();

  return (
    <>
    <SEO title="E-Commerce" description="Shop online with MytelPay..." canonicalPath="/services/e-commerce" />
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }} className="w-full min-h-[70vh] flex items-center justify-center px-4">
      <div className="text-center">
        <div className="mx-auto w-48 h-48 rounded-full bg-gradient-to-br from-pink-50 to-purple-50 flex items-center justify-center mb-8">
          <svg className="w-24 h-24 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-primary">{t('eCommerce.comingSoon')}</h2>
      </div>
    </motion.div>
    </>
  );
}