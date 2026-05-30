import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import { Layout } from './components/Layout';
import { ScrollToTop } from './components/ScrollToTop';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { News } from './pages/News';
import { NewsDetail } from './pages/NewsDetail';
import { Promotion } from './pages/Promotion';
import { PromotionDetail } from './pages/PromotionDetail';
import { Terms } from './pages/Terms';
import { Privacy } from './pages/Privacy';
import { FAQ } from './pages/FAQ';
import { Guideline } from './pages/Guideline';
import { Services } from './pages/Services';
import { PaymentBilling } from './pages/PaymentBilling';
import { PaymentBillingElectricity } from './pages/PaymentBillingElectricity';
import { PaymentBillingFtth } from './pages/PaymentBillingFtth';
import { PaymentBillingSkynet } from './pages/PaymentBillingSkynet';
import { PaymentBillingCanal } from './pages/PaymentBillingCanal';
import { Download } from './pages/Download';
import { DownloadDetail } from './pages/DownloadDetail';
import { AgentFinder } from './pages/AgentFinder';
import { TransferMoney } from './pages/TransferMoney';
import { QrPay } from './pages/services/QrPay';
import { TopUp } from './pages/services/TopUp';
import { GameUtility } from './pages/services/GameUtility';
import { ECommerce } from './pages/services/ECommerce';
import '../i18n/config';

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 0 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 0 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/transfer-money" element={<TransferMoney />} />
          <Route path="/services/qr-pay" element={<QrPay />} />
          <Route path="/services/top-up" element={<TopUp />} />
          <Route path="/services/topup" element={<Navigate to="/services/top-up" replace />} />
          <Route path="/services/games-utility" element={<GameUtility />} />
          <Route path="/services/e-commerce" element={<ECommerce />} />
          <Route path="/services/payment-billing" element={<PaymentBilling />} />
          <Route path="/download" element={<Download />} />
          <Route path="/download/:appId" element={<DownloadDetail />} />
          <Route path="/agents" element={<AgentFinder />} />
          <Route path="/news" element={<News />} />
          <Route path="/news/:id" element={<NewsDetail />} />
          <Route path="/promotion" element={<Promotion />} />
          <Route path="/promotion/:id" element={<PromotionDetail />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/guideline" element={<Guideline />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Layout>
        <AnimatedRoutes />
      </Layout>
    </BrowserRouter>
  );
}