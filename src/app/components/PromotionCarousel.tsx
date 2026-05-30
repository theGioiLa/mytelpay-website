import { useState, useEffect } from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { Link } from 'react-router';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { fetchPromotions as fetchPromotionsApi } from '../apis/api';
import '../../styles/carousel.css';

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
  shortDescriptionMm: string | null;
  content: string | null;
  contentMm: string | null;
}

function CustomPrevArrow(props: any) {
  const { className, onClick } = props;
  return (
    <div className={className} onClick={onClick}>
      <ChevronLeft className="h-5 w-5" />
    </div>
  );
}

function CustomNextArrow(props: any) {
  const { className, onClick } = props;
  return (
    <div className={className} onClick={onClick}>
      <ChevronRight className="h-5 w-5" />
    </div>
  );
}

export function PromotionCarousel() {
  const { t, i18n } = useTranslation();
  const [promotions, setPromotions] = useState<PromotionItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPromotions();
  }, []);

  const fetchPromotions = async () => {
    setLoading(true);
    const data = await fetchPromotionsApi();
    setPromotions(data);
    setLoading(false);
  };

  const settings = {
    dots: true,
    infinite: true,
    speed: 700,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 6000,
    pauseOnHover: true,
    arrows: true,
    adaptiveHeight: false,
    prevArrow: <CustomPrevArrow />,
    nextArrow: <CustomNextArrow />,
  };

  if (loading) {
    return (
      <div className="w-full h-[500px] bg-gradient-to-br from-gray-100 to-gray-50 animate-pulse"></div>
    );
  }

  if (promotions.length === 0) {
    return null;
  }

  return (
    <div className="w-full overflow-hidden shadow-2xl xl:pt-8">
      <Slider {...settings}>
        {promotions.map((promo) => {
          const title = i18n.language === 'my' && promo.titleMm ? promo.titleMm : promo.title;
          const desc = i18n.language === 'my' && promo.shortDescriptionMm ? promo.shortDescriptionMm : promo.shortDescription;
          return (
          <div key={promo.id}>
            <div className="relative h-[500px] w-full overflow-hidden xl:rounded-2xl">
              {promo.hot && (
                <div className="absolute top-4 right-4 z-10 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500 text-white text-sm font-semibold shadow-xl">
                  🎉 {t('promotion.hotPromotion')}
                </div>
              )}
              {/* Background Image with Overlay */}
              <div className="absolute inset-0">
                {promo.thumbnail ? (
                  <>
                    <img
                      src={promo.thumbnail}
                      alt={title}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.style.display = 'none';
                        const parent = target.parentElement;
                        if (parent) {
                          parent.style.background = 'linear-gradient(135deg, #D93079 0%, #A51F5D 100%)';
                        }
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent"></div>
                  </>
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-[#D93079] via-[#A51F5D] to-[#1E293B]"></div>
                )}
              </div>

              {/* Content */}
              <div className="relative h-full flex items-end">
                <div className="container mx-auto pb-16">
                  <div className="max-w-3xl">
                    <Link
                      to={`/promotion/${promo.id}`}
                      className="ml-4 inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-primary text-primary-foreground font-semibold transition-all duration-300 hover:scale-105 hover:shadow-2xl"
                    >
                      {t('promotion.learnMore')}
                      <ArrowRight className="h-5 w-5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
          );
        })}
      </Slider>
    </div>
  );
}