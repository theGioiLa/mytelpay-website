import { lazy, Suspense } from 'react';
import { HashRouter, Routes, Route, Navigate, useLocation } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import { Layout } from './components/Layout';
import { ScrollToTop } from './components/ScrollToTop';
import '../i18n/config';

const Home = lazy(() => import('./pages/Home').then(m => ({ default: m.Home })));
const About = lazy(() => import('./pages/About').then(m => ({ default: m.About })));
const Services = lazy(() => import('./pages/Services').then(m => ({ default: m.Services })));
const TransferMoney = lazy(() => import('./pages/guidelines/TransferMoney').then(m => ({ default: m.TransferMoney })));
const QrPay = lazy(() => import('./pages/services/QrPay').then(m => ({ default: m.QrPay })));
const TopUp = lazy(() => import('./pages/services/TopUp').then(m => ({ default: m.TopUp })));
const GameUtility = lazy(() => import('./pages/services/GameUtility').then(m => ({ default: m.GameUtility })));
const ECommerce = lazy(() => import('./pages/services/ECommerce').then(m => ({ default: m.ECommerce })));
const PaymentBilling = lazy(() => import('./pages/guidelines/PaymentBilling').then(m => ({ default: m.PaymentBilling })));
const Download = lazy(() => import('./pages/Download').then(m => ({ default: m.Download })));
const DownloadDetail = lazy(() => import('./pages/DownloadDetail').then(m => ({ default: m.DownloadDetail })));
const AgentFinder = lazy(() => import('./pages/AgentFinder').then(m => ({ default: m.AgentFinder })));
const News = lazy(() => import('./pages/News').then(m => ({ default: m.News })));
const NewsDetail = lazy(() => import('./pages/NewsDetail').then(m => ({ default: m.NewsDetail })));
const Promotion = lazy(() => import('./pages/Promotion').then(m => ({ default: m.Promotion })));
const PromotionDetail = lazy(() => import('./pages/PromotionDetail').then(m => ({ default: m.PromotionDetail })));
const Terms = lazy(() => import('./pages/Terms').then(m => ({ default: m.Terms })));
const Privacy = lazy(() => import('./pages/Privacy').then(m => ({ default: m.Privacy })));
const FAQ = lazy(() => import('./pages/FAQ').then(m => ({ default: m.FAQ })));
const Guideline = lazy(() => import('./pages/guidelines/Guideline').then(m => ({ default: m.Guideline })));
const CashInOut = lazy(() => import('./pages/guidelines/CashInOut').then(m => ({ default: m.CashInOut })));
const CashInOutDetail = lazy(() => import('./pages/guidelines/CashInOutDetail').then(m => ({ default: m.CashInOutDetail })));
const GuidelineRegistration = lazy(() => import('./pages/guidelines/GuidelineRegistration').then(m => ({ default: m.GuidelineRegistration })));
const Remittance = lazy(() => import('./pages/guidelines/Remittance').then(m => ({ default: m.Remittance })));

function PageLoader() {
  return (
    <div className="w-full min-h-[60vh] flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-[var(--primary)] border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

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
        <Suspense fallback={<PageLoader />}>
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
            <Route path="/guideline/payment-billing" element={<PaymentBilling />} />
            <Route path="/guideline/transfer-money" element={<TransferMoney />} />
            <Route path="/guideline/cash-in-out" element={<CashInOut />} />
            <Route path="/guideline/cash-in-out/:id" element={<CashInOutDetail />} />
            <Route path="/guideline/registration" element={<GuidelineRegistration />} />
            <Route path="/guideline/remittance" element={<Remittance />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <Layout>
        <AnimatedRoutes />
      </Layout>
    </HashRouter>
  );
}
