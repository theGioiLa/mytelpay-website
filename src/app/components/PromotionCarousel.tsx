import { useState, useEffect, useMemo } from 'react';
import Slider from 'react-slick';
import { Link } from 'react-router';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { fetchPromotions as fetchPromotionsApi } from '../apis/api';
import { localeContent } from '../utils/shared';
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
    fetchPromotionsApi().then((data) => {
      setPromotions(data);
      setLoading(false);
    });
  }, []);

  const settings = useMemo(() => ({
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
  }), []);

  if (loading) {
    return (
      <div className="w-full h-[300px] md:h-[400px] lg:h-[500px] bg-gradient-to-br from-gray-100 to-gray-50 animate-pulse"></div>
    );
  }

  if (promotions.length === 0) {
    return (
      <div className="relative w-full h-[300px] md:h-[400px] lg:h-[500px] overflow-hidden sm:rounded-none md:rounded-md">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url("https://cdn.mytelpay.com.mm/website/banner/hero.webp")' }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/20"></div>
        <div className="relative h-full flex items-center">
          <div className="container mx-auto px-6 md:px-10">
            <div className="max-w-3xl space-y-3 sm:space-y-4">
              <h2 className="text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-normal">
                Pay it your way!
              </h2>
              <p className="text-gray-200 text-sm sm:text-base md:text-lg leading-relaxed md:leading-loose max-w-xl">
                {t('home.hero.subtitle')}
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full overflow-hidden xl:p-8">
      <Slider {...settings}>
        {promotions.map((promo) => {
          const title = localeContent(promo, 'title', i18n.language) || promo.title;
          const desc = localeContent(promo, 'shortDescription', i18n.language) || promo.shortDescription;
          return (
          <div key={promo.id}>
            <div className="relative h-[300px] md:h-[400px] lg:h-[500px] w-full overflow-hidden md:rounded-md xl:rounded-2xl">
              {promo.hot && (
                <div className="absolute top-4 right-4 z-10 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500 text-white text-sm font-semibold shadow-xl">
                  🎉 {t('promotion.hotPromotion')}
                </div>
              )}
              {/* Background Image with dark overlay */}
              <div className="absolute inset-0">
                {promo.thumbnail ? (
                  <>
                    <img
                      src={promo.thumbnail}
                      alt={title}
                      width="1920"
                      height="500"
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
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/30"></div>
                  </>
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-[#D93079] via-[#A51F5D] to-[#1E293B]"></div>
                )}
              </div>

              {/* Content */}
              <div className="relative h-full flex items-center">
                <div className="container mx-auto px-6 md:px-10">
                  <div className="max-w-3xl bg-black/40 backdrop-blur-sm rounded-2xl p-4 sm:p-6 md:p-8 border border-white/10 space-y-3 sm:space-y-4 lg:space-y-8">
                    <h2 className="text-white text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold leading-normal">
                      {title}
                    </h2>
                    {desc && (
                      <p className="text-gray-200 text-sm sm:text-base md:text-lg leading-relaxed md:leading-loose line-clamp-2 sm:line-clamp-3">
                        {desc}
                      </p>
                    )}
                    <Link
                      to={`/promotion/${promo.id}`}
                      className="inline-flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl bg-primary text-white text-sm sm:text-base font-semibold transition-all duration-300 hover:scale-105 hover:shadow-2xl"
                    >
                      {t('promotion.learnMore')}
                      <ArrowRight className="h-4 w-4" />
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