import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { fadeUp, stagger } from '../utils/animation';
import { Smartphone, Download as DownloadIcon, Apple, Play, Store, FileDown, CheckCircle, Star } from 'lucide-react';
import { fetchDigitalApplications } from '../apis/api';
import type { DigitalAppItem } from '../apis/api';

export function Download() {
  const { t, i18n } = useTranslation();
  const [appData, setAppData] = useState<DigitalAppItem | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAppData();
  }, []);

  const loadAppData = async () => {
    setLoading(true);
    try {
      const apps = await fetchDigitalApplications();
      if (apps.length > 0) {
        setAppData(apps[0]);
      }
    } finally {
      setLoading(false);
    }
  };

  const getStoreIcon = (storeType: string) => {
    switch (storeType) {
      case 'Apple':
        return Apple;
      case 'Android':
        return Play;
      case 'Huawei':
        return Store;
      case 'APK':
        return FileDown;
      default:
        return DownloadIcon;
    }
  };

  const getStoreName = (storeType: string) => {
    switch (storeType) {
      case 'Apple':
        return 'App Store';
      case 'Android':
        return 'Google Play';
      case 'Huawei':
        return 'AppGallery';
      case 'APK':
        return 'Download APK';
      default:
        return storeType;
    }
  };

  return (
    <div className="w-full">
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        className="relative overflow-hidden bg-gradient-to-br from-[#D93079] to-[#A51F5D] py-20"
      >
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center text-white">
            <Smartphone className="h-20 w-20 mx-auto mb-6" />
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              {loading ? 'Download MytelPay' : (i18n.language === 'my' ? appData?.nameMm : appData?.name)}
            </h1>
            <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto leading-relaxed">
              {loading ? 'Get the app and enjoy convenient mobile payments' : (i18n.language === 'my' ? appData?.descriptionMm : appData?.description)}
            </p>
          </div>
        </div>
      </motion.section>

      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        className="py-20"
      >
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-gray-900">
              Choose Your Platform
            </h2>

            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="h-32 bg-gray-100 rounded-2xl animate-pulse"></div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {appData?.downloadChannels?.map((channel, index) => {
                  const Icon = getStoreIcon(channel.storeType);
                  return (
                    <a
                      key={index}
                      href={channel.storeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-6 p-8 glass-card rounded-2xl hover:shadow-xl transition-all duration-300"
                    >
                      <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-pink-50 group-hover:bg-[#D93079] transition-colors">
                        <Icon className="h-8 w-8 text-[#D93079] group-hover:text-white transition-colors" />
                      </div>
                      <div className="flex-1">
                        <div className="text-sm text-gray-600 mb-1">Download on</div>
                        <div className="text-xl font-bold text-gray-900">
                          {getStoreName(channel.storeType)}
                        </div>
                      </div>
                      <DownloadIcon className="h-6 w-6 text-gray-400 group-hover:text-[#D93079] transition-colors" />
                    </a>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </motion.section>

      {appData?.features && appData.features.length > 0 && (
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        className="py-20"
      >
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-gray-900">
                Key Features
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {appData.features.map((feature, index) => (
                  <div
                    key={index}
                    className="glass-card rounded-2xl p-8 shadow-lg text-center"
                  >
                    <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-pink-50 flex items-center justify-center">
                      <Star className="h-8 w-8 text-[#D93079]" />
                    </div>
                    <h3 className="font-bold text-xl mb-3 text-gray-900">
                      {i18n.language === 'my' ? feature.nameMm : feature.name}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {i18n.language === 'my' ? feature.descriptionMm : feature.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
      </motion.section>
      )}

      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        className="py-20"
      >
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto bg-gradient-to-br from-pink-50 to-purple-50 rounded-3xl p-12 text-center">
            <CheckCircle className="h-16 w-16 mx-auto mb-6 text-green-500" />
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">
              Trusted by Millions
            </h2>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Join over 5 million active users who trust MytelPay for their daily payment needs
            </p>
            <div className="flex flex-wrap justify-center gap-8 text-center">
              <div>
                <div className="text-4xl font-bold text-[#D93079] mb-2">5M+</div>
                <div className="text-sm text-gray-600">Active Users</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-[#D93079] mb-2">50K+</div>
                <div className="text-sm text-gray-600">Agents</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-[#D93079] mb-2">100K+</div>
                <div className="text-sm text-gray-600">Merchants</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-[#D93079] mb-2">24/7</div>
                <div className="text-sm text-gray-600">Support</div>
              </div>
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  );
}