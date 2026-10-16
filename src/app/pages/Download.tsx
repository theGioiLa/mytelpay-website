import { motion } from 'motion/react';
import { fadeUp } from '../utils/animation';
import { Smartphone, CheckCircle } from 'lucide-react';
import { SEO } from '../components/SEO';
import config from '../../config';

export function Download() {
  return (
    <>
    <SEO title="Download" description="Download the MytelPay app..." canonicalPath="/download" />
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
              Download MytelPay
            </h1>
            <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto leading-relaxed">
              Get the app and enjoy convenient mobile payments
            </p>

            <div className="mt-10 flex justify-center">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 sm:p-4 inline-flex flex-col sm:flex-row items-center gap-3 sm:gap-4 hover:bg-white/20 transition-colors">
                <img src={config.appDownloadQr} alt="Download MytelPay" className="h-28 w-28 sm:h-32 sm:w-32 object-contain" />
                <div className="text-center sm:text-left">
                  <p className="text-base sm:text-lg font-bold text-white">Download Now</p>
                  <p className="text-xs sm:text-sm text-white/70">Scan QR code to download</p>
                </div>
              </div>
            </div>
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
    </>
  );
}