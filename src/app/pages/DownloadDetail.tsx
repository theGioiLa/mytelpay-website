import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { fadeUp } from '../utils/animation';
import { Loader2, ArrowLeft, Smartphone, ChevronRight, Star } from 'lucide-react';
import { fetchDigitalApplicationDetail } from '../apis/api';
import type { DigitalAppItem } from '../apis/api';
import { SEO } from '../components/SEO';
const qrCodeFallback = '/assets/images/mytelpayv2_qr.jpg';

export function DownloadDetail() {
  const { appId } = useParams<{ appId: string }>();
  const { i18n } = useTranslation();
  const [app, setApp] = useState<DigitalAppItem | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (appId) {
      setLoading(true);
      fetchDigitalApplicationDetail(appId).then((data) => {
        setApp(data);
        setLoading(false);
      });
    }
  }, [appId]);

  if (loading) {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }} className="w-full min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-12 w-12 mx-auto mb-4 animate-spin text-[#D93079]" />
          <p className="text-gray-600">Loading...</p>
        </div>
      </motion.div>
    );
  }

  if (!app) {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }} className="w-full min-h-screen flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <p className="text-gray-600 mb-4">Application not found</p>
          <Link
            to="/download"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-white font-medium transition-all duration-300 hover:scale-105"
            style={{ backgroundColor: 'var(--primary)' }}
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Download
          </Link>
        </div>
      </motion.div>
    );
  }

  const appName = i18n.language === 'my' ? app.appNameSectionMm : app.appNameSection;
  const appDesc = i18n.language === 'my' ? app.appDescriptionMm : app.appDescription;
  const featTitle = i18n.language === 'my' ? app.featureTitleMm : app.featureTitle;
  const featDesc = i18n.language === 'my' ? app.featureDescriptionMm : app.featureDescription;

  return (
    <>
    <SEO title="Download App" description="Download MytelPay app details..." canonicalPath="/download/:appId" />
    <div className="w-full">
      <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="border-b border-border/30 bg-background/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
            <ChevronRight className="h-4 w-4" />
            <Link to="/download" className="hover:text-foreground transition-colors">Download</Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-foreground font-medium line-clamp-1">{app.appName}</span>
          </nav>
        </div>
      </motion.section>

      <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="relative h-[500px] md:h-[600px] overflow-hidden bg-gradient-to-br from-gray-900 via-purple-900 to-pink-900">
        {app.backgroundImage && (
          <img
            src={app.backgroundImage}
            alt=""
            className="w-full h-full object-cover"
            onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/10" />
        <div className="absolute inset-0 flex flex-col justify-center pb-8 md:pb-12 px-4 md:px-8 lg:px-16">
          <div className="flex items-center gap-3 md:gap-4 w-auto max-w-2xl bg-black/30 backdrop-blur-md rounded-xl p-4 md:p-5 self-center md:self-start">
            {app.appLogo ? (
              <img
                src={app.appLogo}
                alt={app.appName}
                className="w-20 h-20 md:w-24 md:h-24 shrink-0 rounded-2xl object-contain shadow-lg"
              />
            ) : (
              <div className="w-20 h-20 md:w-24 md:h-24 shrink-0 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center shadow-lg">
                <Smartphone className="h-10 w-10 text-white" />
              </div>
            )}
            <div className="text-left min-w-0 max-w-[75%]">
              <h1 className="text-2xl md:text-4xl font-bold text-white drop-shadow-lg">{appName}</h1>
              {app.shortTagline && (
                <p className="text-base md:text-lg text-white/90 drop-shadow-md">{app.shortTagline}</p>
              )}
              {appDesc && (
                <p className="text-sm md:text-base text-white/80 leading-relaxed drop-shadow-md">{appDesc}</p>
              )}
            </div>
          </div>
          {(app.stores[app.stores.length - 1].iconUrl || qrCodeFallback) && (
            <div className="mt-4 md:mt-6 self-center md:self-start">
              <div className="bg-black/30 backdrop-blur-md rounded-xl p-2.5 md:p-3 inline-flex items-center gap-3">
                <img
                  src={app.stores[app.stores.length - 1].iconUrl || qrCodeFallback}
                  alt="QR Code"
                  className="w-14 h-14 md:w-20 md:h-20 object-contain"
                />
                <div>
                  <p className="text-white/90 text-xs md:text-sm font-medium">
                    {i18n.language === 'my' ? 'QR ကုဒ်ဖြင့် ဒေါင်းလုဒ်လုပ်ရန်' : 'Download Now'}
                  </p>
                  <p className="text-white/60 text-[10px] md:text-xs">
                    {i18n.language === 'my' ? 'QR ကုဒ်ကို စကင်ဖတ်ပါ' : 'Scan QR code'}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </motion.section>

      <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">

            {app.features && app.features.length > 0 && (
              <div>
                {featTitle && (
                  <h2 className="text-2xl font-bold text-center mb-4 text-gray-900">{featTitle}</h2>
                )}
                {featDesc && (
                  <p className="text-gray-600 text-center mb-10 max-w-2xl mx-auto">{featDesc}</p>
                )}
                <div className="space-y-12">
                  {app.features.map((feature, index) => {
                    const fName = i18n.language === 'my' ? feature.featureNameMm : feature.featureName;
                    const fDesc = i18n.language === 'my' ? feature.featureDescriptionMm : feature.featureDescription;
                    const isLeft = index % 2 === 0;
                    return (
                      <div
                        key={feature.featureId}
                        className={`flex flex-col ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-8 md:gap-12`}
                      >
                        <div className="w-full md:w-1/2 flex justify-center">
                          {feature.featureImage ? (
                            <img
                              src={feature.featureImage}
                              alt=""
                              className="w-64 h-64 object-contain rounded-2xl"
                            />
                          ) : (
                            <div className="w-64 h-64 rounded-2xl flex items-center justify-center">
                              <Star className="h-16 w-16 text-[#D93079]" />
                            </div>
                          )}
                        </div>
                        <div className="w-full md:w-1/2">
                          <h3 className="text-2xl font-bold mb-4 text-gray-900">{fName}</h3>
                          <p className="text-gray-600 text-lg leading-relaxed">{fDesc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </motion.section>
    </div>
    </>
  );
}