import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { Bell, Tag, HeadphonesIcon, MessageCircle, CheckCircle } from 'lucide-react';
import { fadeUp, stagger } from '../utils/animation';

export const TELEGRAM_URL = 'https://t.me/MytelPay';
export const VIBER_URL = 'https://invite.viber.com/?g2=AQBNABQGJBILhk29p0jcr6Ynq6kmiP3SyA73WR%2Brx7JS8WtmO8j2JuDZ9iqkpMRm';

const highlightIcons = [Bell, Tag, HeadphonesIcon, MessageCircle];

export function TelegramLogo({ size = 48 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="tg-bg" x1="50%" y1="0%" x2="50%" y2="99.258%">
          <stop offset="0%" stopColor="#2AABEE" />
          <stop offset="100%" stopColor="#229ED9" />
        </linearGradient>
      </defs>
      <circle cx="64" cy="64" r="64" fill="url(#tg-bg)" />
      <path fill="white" d="M28.9700376,63.3244248 C47.6273373,55.1957357 60.0684594,49.8368063 66.2934036,47.2476366 C84.0668845,39.855031 87.7600616,38.5708563 90.1672227,38.528 C90.6966555,38.5191258 91.8804274,38.6503351 92.6472251,39.2725385 C93.294694,39.7979149 93.4728387,40.5076237 93.5580865,41.0057381 C93.6433345,41.5038525 93.7494885,42.63857 93.6651041,43.5252052 C92.7019529,53.6451182 88.5344133,78.2034783 86.4142057,89.5379542 C85.5170662,94.3339958 83.750571,95.9420841 82.0403991,96.0994568 C78.3237996,96.4414641 75.5015827,93.6432685 71.9018743,91.2836143 C66.2690414,87.5912212 63.0868492,85.2926952 57.6192095,81.6896017 C51.3004058,77.5256038 55.3966232,75.2369981 58.9976911,71.4967761 C59.9401076,70.5179421 76.3155302,55.6232293 76.6324771,54.2720454 C76.6721165,54.1030573 76.7089039,53.4731496 76.3346867,53.1405352 C75.9604695,52.8079208 75.4081573,52.921662 75.0095933,53.0121213 C74.444641,53.1403447 65.4461175,59.0880351 48.0140228,70.8551922 C45.4598218,72.6091037 43.1463059,73.4636682 41.0734751,73.4188859 C38.7883453,73.3695169 34.3926725,72.1268388 31.1249416,71.0646282 C27.1169366,69.7617838 23.931454,69.0729605 24.208838,66.8603276 C24.3533167,65.7078514 25.9403832,64.5292172 28.9700376,63.3244248 Z" />
    </svg>
  );
}

export function ViberLogo({ size = 48 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="256" cy="256" r="256" fill="#7360F2" />
      <path fill="white" d="M444 49.9C431.3 38.2 379.9.9 265.3.4c0 0-135.1-8.1-200.9 52.3C27.8 89.3 14.9 143 13.5 209.5c-1.4 66.5-3.1 191.1 117 224.9h.1l-.1 51.6s-.8 20.9 13 25.1c16.6 5.2 26.4-10.7 42.3-27.8 8.7-9.4 20.7-23.2 29.8-33.7 82.2 6.9 145.3-8.9 152.5-11.2 16.6-5.4 110.5-17.4 125.7-142 15.8-128.6-7.6-209.8-49.8-246.5zM457.9 287c-12.9 104-89 110.6-103 115.1-6 1.9-61.5 15.7-131.2 11.2 0 0-52 62.7-68.2 79-5.3 5.3-11.1 4.8-11-5.7 0-6.9.4-85.7.4-85.7-.1 0-.1 0 0 0-101.8-28.2-95.8-134.3-94.7-189.8 1.1-55.5 11.6-101 42.6-131.6 55.7-50.5 170.4-43 170.4-43 96.9.4 143.3 29.6 154.1 39.4 35.7 30.6 53.9 103.8 40.6 211.1zm-139-80.8c.4 8.6-12.5 9.2-12.9.6-1.1-22-11.4-32.7-32.6-33.9-8.6-.5-7.8-13.4.7-12.9 27.9 1.5 43.4 17.5 44.8 46.2zm20.3 11.3c1-42.4-25.5-75.6-75.8-79.3-8.5-.6-7.6-13.5.9-12.9 58 4.2 88.9 44.1 87.8 92.5-.1 8.6-13.1 8.2-12.9-.3zm47 13.4c.1 8.6-12.9 8.7-12.9.1-.6-81.5-54.9-125.9-120.8-126.4-8.5-.1-8.5-12.9 0-12.9 73.7.5 133 51.4 133.7 139.2zM374.9 329v.2c-10.8 19-31 40-51.8 33.3l-.2-.3c-21.1-5.9-70.8-31.5-102.2-56.5-16.2-12.8-31-27.9-42.4-42.4-10.3-12.9-20.7-28.2-30.8-46.6-21.3-38.5-26-55.7-26-55.7-6.7-20.8 14.2-41 33.3-51.8h.2c9.2-4.8 18-3.2 23.9 3.9 0 0 12.4 14.8 17.7 22.1 5 6.8 11.7 17.7 15.2 23.8 6.1 10.9 2.3 22-3.7 26.6l-12 9.6c-6.1 4.9-5.3 14-5.3 14s17.8 67.3 84.3 84.3c0 0 9.1.8 14-5.3l9.6-12c4.6-6 15.7-9.8 26.6-3.7 14.7 8.3 33.4 21.2 45.8 32.9 7 5.7 8.6 14.4 3.8 23.6z" />
    </svg>
  );
}



const highlightKeys = ['announcements', 'promotions', 'support', 'updates'] as const;

export function CommunitySection() {
  const { t } = useTranslation();

  const highlights = highlightKeys.map((key, i) => ({
    icon: highlightIcons[i],
    label: t(`community.highlights.${key}`),
  }));

  return (
    <section className="relative py-20 md:py-28 overflow-hidden">
      {/* Gradient background */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(135deg, #f0f7ff 0%, #fce4f3 40%, #ede9fe 100%)',
        }}
      />

      <div className="relative z-10 container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="text-center mb-14"
        >
          <span
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-5 uppercase tracking-widest"
            style={{ background: 'rgba(216,27,96,0.1)', color: '#D81B60' }}
          >
            <CheckCircle className="h-3.5 w-3.5" />
            {t('community.badge')}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
            {t('community.title')}
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed">
            {t('community.subtitle')}
          </p>

          {/* Highlight tags */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="flex flex-wrap justify-center gap-3 mt-7"
          >
            {highlights.map(({ icon: Icon, label }) => (
              <motion.span
                key={label}
                variants={fadeUp}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border"
                style={{ background: 'rgba(255,255,255,0.7)', borderColor: 'rgba(216,27,96,0.2)', color: '#555' }}
              >
                <Icon className="h-3.5 w-3.5" style={{ color: '#D81B60' }} />
                {label}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>

        {/* Channel Cards */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto"
        >
          {/* Telegram Card */}
          <motion.div
            variants={fadeUp}
            className="group relative rounded-2xl p-7 border transition-all duration-300 hover:scale-[1.03] hover:shadow-2xl"
            style={{
              background: 'rgba(255,255,255,0.65)',
              backdropFilter: 'blur(18px)',
              WebkitBackdropFilter: 'blur(18px)',
              borderColor: 'rgba(34,158,217,0.25)',
              boxShadow: '0 4px 24px rgba(34,158,217,0.08)',
            }}
          >
            {/* Glow on hover */}
            <div
              className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
              style={{ background: 'linear-gradient(135deg, rgba(34,158,217,0.08) 0%, rgba(34,158,217,0.03) 100%)' }}
            />

            <div className="relative z-10">
              <div className="flex items-start justify-between mb-5">
                <div className="flex items-center gap-3">
                  <TelegramLogo size={52} />
                  <div>
                    <h3 className="font-bold text-lg text-gray-900">{t('community.telegram.title')}</h3>
                    <span
                      className="text-xs font-medium px-2 py-0.5 rounded-full"
                      style={{ background: 'rgba(34,158,217,0.12)', color: '#229ED9' }}
                    >
                      {t('community.telegram.badge')}
                    </span>
                  </div>
                </div>
                <span className="text-xs text-gray-400 font-medium">@MytelPay</span>
              </div>

              <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                {t('community.telegram.description')}
              </p>

              <a
                href={TELEGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl font-semibold text-white text-sm transition-all duration-200 hover:brightness-110 hover:shadow-lg active:scale-95"
                style={{ background: 'linear-gradient(135deg, #229ED9 0%, #1a8fbf 100%)' }}
              >
                <TelegramLogo size={18} />
                {t('community.telegram.cta')}
              </a>
            </div>
          </motion.div>

          {/* Viber Card */}
          <motion.div
            variants={fadeUp}
            className="group relative rounded-2xl p-7 border transition-all duration-300 hover:scale-[1.03] hover:shadow-2xl"
            style={{
              background: 'rgba(255,255,255,0.65)',
              backdropFilter: 'blur(18px)',
              WebkitBackdropFilter: 'blur(18px)',
              borderColor: 'rgba(115,96,242,0.25)',
              boxShadow: '0 4px 24px rgba(115,96,242,0.08)',
            }}
          >
            {/* Glow on hover */}
            <div
              className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
              style={{ background: 'linear-gradient(135deg, rgba(115,96,242,0.08) 0%, rgba(115,96,242,0.03) 100%)' }}
            />

            <div className="relative z-10">
              <div className="flex items-start justify-between mb-5">
                <div className="flex items-center gap-3">
                  <ViberLogo size={52} />
                  <div>
                    <h3 className="font-bold text-lg text-gray-900">{t('community.viber.title')}</h3>
                    <span
                      className="text-xs font-medium px-2 py-0.5 rounded-full"
                      style={{ background: 'rgba(115,96,242,0.12)', color: '#7360F2' }}
                    >
                      {t('community.viber.badge')}
                    </span>
                  </div>
                </div>
                <span className="text-xs text-gray-400 font-medium">@MytelPay</span>
              </div>

              <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                {t('community.viber.description')}
              </p>

              <a
                target='_blank'
                href={VIBER_URL}
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl font-semibold text-white text-sm transition-all duration-200 hover:brightness-110 hover:shadow-lg active:scale-95"
                style={{ background: 'linear-gradient(135deg, #7360F2 0%, #5a4cd4 100%)' }}
              >
                <ViberLogo size={18} />
                {t('community.viber.cta')}
              </a>
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom trust line */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="text-center mt-10"
        >
          <p className="text-xs text-gray-400 flex items-center justify-center gap-1.5">
            <CheckCircle className="h-3.5 w-3.5" style={{ color: '#D81B60' }} />
            {t('community.trust')}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
