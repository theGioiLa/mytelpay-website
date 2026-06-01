import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router';
import { Calendar, TrendingUp, Loader2, ArrowLeft, Share2, Clock, ChevronRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { fadeUp, slideLeft } from '../utils/animation';
import { fetchPromotionDetail, fetchPromotions } from '../apis/api';

interface PromotionItem {
  id: string;
  name: string;
  type: string;
  title: string;
  titleMm: string;
  thumbnail: string;
  objectName: string;
  status: boolean;
  createdAt: string;
  updatedAt: string;
  userId: string;
  hot: boolean;
  shortDescription: string | null;
  content: string | null;
}

export function PromotionDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const [promotion, setPromotion] = useState<PromotionItem | null>(null);
  const [relatedPromotions, setRelatedPromotions] = useState<PromotionItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (id) {
      loadPromotionDetail();
    }
  }, [id]);

  const loadPromotionDetail = async () => {
    setLoading(true);
    setError(null);
    try {
      const item = await fetchPromotionDetail(id!);
      if (item) {
        setPromotion(item);
        const all = await fetchPromotions();
        const related = all.filter(i => i.id !== id).slice(0, 3);
        setRelatedPromotions(related);
      } else {
        setError(t('promotion.notFound'));
      }
    } catch {
      setError(t('promotion.failedToLoad'));
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    try {
      const [datePart] = dateString.split(' ');
      const [year, month, day] = datePart.split('-');
      const fullYear = year.length === 2 ? `20${year}` : year;
      const date = new Date(`${fullYear}-${month}-${day}`);
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    } catch {
      return dateString;
    }
  };

  const handleShare = async () => {
    const url = window.location.href;
    const title = promotion?.title || '';

    if (navigator.share) {
      try {
        await navigator.share({ title, url });
      } catch {
        // Share cancelled or failed
      }
    } else {
      navigator.clipboard.writeText(url);
      alert('Link copied to clipboard!');
    }
  };

  if (loading) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="w-full min-h-screen flex items-center justify-center"
      >
        <div className="text-center">
          <Loader2 className="h-12 w-12 mx-auto mb-4 animate-spin" style={{ color: 'var(--primary)' }} />
          <p className="text-muted-foreground">{t('promotion.loading')}</p>
        </div>
      </motion.div>
    );
  }

  if (error || !promotion) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="w-full min-h-screen flex items-center justify-center"
      >
        <div className="text-center max-w-md mx-auto px-4">
          <p className="text-muted-foreground mb-4">{error || t('promotion.notFound')}</p>
          <Link
            to="/promotion"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-white font-medium transition-all duration-300 hover:scale-105"
            style={{ backgroundColor: 'var(--primary)' }}
          >
            <ArrowLeft className="h-4 w-4" />
            {t('promotion.backToPromotions')}
          </Link>
        </div>
      </motion.div>
    );
  }

  const currentTitle = i18n.language === 'my' && promotion.titleMm ? promotion.titleMm : promotion.title;
  const currentDescription = i18n.language === 'my' && promotion.shortDescriptionMm ? promotion.shortDescriptionMm : promotion.shortDescription;
  const currentContent = i18n.language === 'my' && promotion.contentMm ? promotion.contentMm : promotion.content;

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={fadeUp}
      className="w-full"
    >
      {/* Breadcrumb */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={slideLeft}
        className="border-b border-border/30 bg-background/50 backdrop-blur-sm"
      >
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link to="/" className="hover:text-foreground transition-colors">
              {t('nav.home')}
            </Link>
            <ChevronRight className="h-4 w-4" />
            <Link to="/promotion" className="hover:text-foreground transition-colors">
              {t('nav.promotion')}
            </Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-foreground font-medium line-clamp-1">
              {currentTitle}
            </span>
          </nav>
        </div>
      </motion.section>

      {/* Hero Image */}
      {promotion.thumbnail && (
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="relative h-[300px] md:h-[400px] lg:h-[500px] overflow-hidden bg-muted"
        >
          <img
            src={promotion.thumbnail}
            alt={currentTitle}
            className="w-full h-full object-cover"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.style.display = 'none';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

          {promotion.hot && (
            <div className="absolute top-6 right-6 flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--destructive)] text-white text-sm font-medium shadow-lg">
              <TrendingUp className="h-4 w-4" />
              {t('promotion.hotPromotion')}
            </div>
          )}
        </motion.section>
      )}

      {/* Main Content */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        className="py-12 md:py-16 lg:py-20"
      >
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
              {/* Main Article */}
              <article className="lg:col-span-2">
                {/* Back Button */}
                <button
                  onClick={() => navigate('/promotion')}
                  className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
                >
                  <ArrowLeft className="h-4 w-4" />
                  {t('promotion.backToPromotions')}
                </button>

                {/* Article Header */}
                <header className="mb-8">
                  <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
                    {currentTitle}
                  </h1>

                  <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-6">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      <span>{formatDate(promotion.createdAt)}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      <span>{formatDate(promotion.updatedAt)}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={handleShare}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg glass-card hover:shadow-[var(--shadow-sm)] transition-all"
                    >
                      <Share2 className="h-4 w-4" />
                      <span className="text-sm font-medium">{t('promotion.share')}</span>
                    </button>
                  </div>
                </header>

                {/* Article Content */}
                <div className="prose prose-lg max-w-none">
                  {currentDescription && (
                    <div className="glass-card p-6 rounded-[var(--radius-xl)] mb-8">
                      <p className="text-lg leading-relaxed text-foreground font-medium">
                        {currentDescription}
                      </p>
                    </div>
                  )}

                  {currentContent && (
                    <div
                      className="article-content text-foreground/90 leading-relaxed"
                      dangerouslySetInnerHTML={{ __html: currentContent }}
                    />
                  )}
                </div>

                {/* Share section at bottom */}
                <div className="mt-12 pt-8 border-t border-border">
                  <div className="flex items-center justify-between gap-3">
                    <button
                      onClick={() => navigate('/promotion')}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-lg glass-card hover:shadow-[var(--shadow-md)] transition-all"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      <span className="font-medium">
                        <span className="sm:hidden">All</span>
                        <span className="hidden sm:inline">{t('promotion.allPromotions')}</span>
                      </span>
                    </button>
                    <button
                      onClick={handleShare}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-white font-medium transition-all duration-300 hover:scale-105"
                      style={{ backgroundColor: 'var(--primary)' }}
                    >
                      <Share2 className="h-4 w-4" />
                      <span className="sm:hidden">{t('promotion.share')}</span>
                      <span className="hidden sm:inline">{t('promotion.sharePromotion')}</span>
                    </button>
                  </div>
                </div>
              </article>

              {/* Sidebar */}
              <aside className="lg:col-span-1">
                <div className="top-24 lg:sticky space-y-8">
                  {/* Related Promotions */}
                  {relatedPromotions.length > 0 && (
                    <div className="glass-card p-6 rounded-[var(--radius-xl)]">
                      <h3 className="font-bold text-xl mb-6">{t('promotion.relatedPromotions')}</h3>
                      <div className="space-y-4">
                        {relatedPromotions.map((item) => {
                          const relatedTitle = i18n.language === 'my' && item.titleMm ? item.titleMm : item.title;
                          return (
                            <Link
                              key={item.id}
                              to={`/promotion/${item.id}`}
                              className="block group"
                            >
                              <div className="flex gap-3">
                                {item.thumbnail && (
                                  <div className="relative w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden bg-muted">
                                    <img
                                      src={item.thumbnail}
                                      alt={relatedTitle}
                                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                      onError={(e) => {
                                        const target = e.target as HTMLImageElement;
                                        target.style.display = 'none';
                                      }}
                                    />
                                  </div>
                                )}
                                <div className="flex-1 min-w-0">
                                  <h4 className="font-medium text-sm line-clamp-2 group-hover:text-[var(--primary)] transition-colors mb-1">
                                    {relatedTitle}
                                  </h4>
                                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                    <Calendar className="h-3 w-3" />
                                    <span>{formatDate(item.createdAt)}</span>
                                  </div>
                                </div>
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                      <Link
                        to="/promotion"
                        className="block mt-6 pt-4 border-t border-border text-sm font-medium text-center hover:text-[var(--primary)] transition-colors"
                      >
                        {t('promotion.viewAll')} →
                      </Link>
                    </div>
                  )}

                  {/* Ad or CTA space */}
                  <div className="glass-card p-6 rounded-[var(--radius-xl)] text-center">
                    <h3 className="font-bold text-xl mb-4">Get MytelPay</h3>
                    <p className="text-sm text-muted-foreground mb-6">
                      Download the app and start enjoying seamless digital payments
                    </p>
                    <Link
                      to="/download"
                      className="inline-block w-full px-6 py-3 rounded-lg text-white font-medium transition-all duration-300 hover:scale-105"
                      style={{ backgroundColor: 'var(--primary)' }}
                    >
                      Download Now
                    </Link>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </motion.section>
    </motion.div>
  );
}
