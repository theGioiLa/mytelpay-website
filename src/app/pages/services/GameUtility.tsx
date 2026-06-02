import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { SEO } from '../../components/SEO';

export function GameUtility() {
  const { t } = useTranslation();

  return (
    <>
    <SEO title="Game & Utility" description="Purchase game cards and digital content..." canonicalPath="/services/games-utility" />
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }} className="w-full min-h-[70vh] flex items-center justify-center px-4">
      <div className="text-center">
        <div className="mx-auto w-48 h-48 rounded-full bg-gradient-to-br from-pink-50 to-purple-50 flex items-center justify-center mb-8">
          <svg className="w-24 h-24 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-primary">{t('gameUtility.comingSoon')}</h2>
      </div>
    </motion.div>
    </>
  );
}