import React, { useState, useEffect } from 'react';
import { 
  Sparkles, ArrowRight, ShieldCheck, Truck, RotateCcw, 
  Flame, Clock, ChevronRight, ChevronLeft, Zap, Award, TrendingUp
} from 'lucide-react';
import CategorySlider from '../../components/CategorySlider';
import ProductCarousel from '../../components/ProductCarousel';
import { api } from '../../api';

export default function HomePage({ onNavigate }) {
  const [banners, setBanners] = useState([]);
  const [activeBanner, setActiveBanner] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [flashSaleProducts, setFlashSaleProducts] = useState([]);
  const [newArrivals, setNewArrivals] = useState([]);
  const [bestSellingProducts, setBestSellingProducts] = useState([]);
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Countdown timer for flash sale
  const [timeLeft, setTimeLeft] = useState({ hours: 14, minutes: 32, seconds: 45 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 24, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    Promise.all([
      api.getBanners('hero_slider'),
      api.getProducts({ is_flash_sale: true, limit: 12 }),
      api.getProducts({ is_featured: true, limit: 12 }),
      api.getProducts({ sort_by: 'popularity', limit: 24 }),
      api.getProducts({ sort_by: 'newest', limit: 24 })
    ])
      .then(([b, flashRes, featRes, popRes, newRes]) => {
        const now = new Date();
        const validBanners = (b || []).filter(item => {
          if (item.is_active === false) return false;
          if (item.start_date && new Date(item.start_date) > now) return false;
          if (item.end_date && new Date(item.end_date) < now) return false;
          return true;
        }).sort((x, y) => (x.display_order || 0) - (y.display_order || 0));

        const flashItems = flashRes.items || [];
        const flashIds = new Set(flashItems.map(p => p.id));

        const featItems = (featRes.items || []).filter(p => !flashIds.has(p.id));
        const featIds = new Set(featItems.map(p => p.id));

        const bestItems = (popRes.items || [])
          .filter(p => !flashIds.has(p.id) && !featIds.has(p.id))
          .slice(0, 7);
        const bestIds = new Set(bestItems.map(p => p.id));

        const newestItems = (newRes.items || [])
          .filter(p => !flashIds.has(p.id) && !featIds.has(p.id) && !bestIds.has(p.id))
          .slice(0, 7);

        setBanners(validBanners);
        setFlashSaleProducts(flashItems);
        setFeaturedProducts(featItems);
        setBestSellingProducts(bestItems);
        setNewArrivals(newestItems);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  // Auto advance hero banner (pauses on hover)
  useEffect(() => {
    if (banners.length > 1 && !isHovered) {
      const interval = setInterval(() => {
        setActiveBanner(prev => (prev + 1) % banners.length);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [banners, isHovered]);

  const handlePrevBanner = () => {
    setActiveBanner(prev => (prev === 0 ? banners.length - 1 : prev - 1));
  };

  const handleNextBanner = () => {
    setActiveBanner(prev => (prev + 1) % banners.length);
  };

  const handleBannerClick = (banner) => {
    const targetUrl = banner.link_url || '/products';
    if (targetUrl.startsWith('http://') || targetUrl.startsWith('https://')) {
      window.open(targetUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    if (targetUrl.includes('is_flash_sale=true')) {
      onNavigate('plp', { is_flash_sale: true });
    } else if (targetUrl.includes('category_id=')) {
      const match = targetUrl.match(/category_id=(\d+)/);
      if (match) {
        onNavigate('plp', { category_id: parseInt(match[1]) });
      } else {
        onNavigate('plp');
      }
    } else {
      onNavigate('plp');
    }
  };

  return (
    <div className="w-full pb-16">
      {/* Homepage-Only Continuous Category Slider Directly Below Main Header */}
      <CategorySlider onNavigate={onNavigate} />

      <div className="w-full space-y-10 pt-3 sm:pt-4">
      {/* 1. Dynamic Hero Slider & Banners - Balanced Brightness & Legibility */}
      <section 
        className="w-full px-4 sm:px-6 lg:px-8"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="relative overflow-hidden bg-slate-900 text-white rounded-xl shadow-lg select-none group w-full">
          {banners.length > 0 ? (
            <div className="relative min-h-[320px] sm:min-h-[440px] md:min-h-[500px] flex items-center">
              {banners.map((b, idx) => (
                <div
                  key={b.id || idx}
                  className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                    idx === activeBanner ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                  }`}
                >
                  {/* Background Image: Lightened to 0.85 opacity so it is clearly visible and recognizable */}
                  <img
                    src={b.image_url}
                    alt={b.title}
                    className="w-full h-full object-cover opacity-85 transition-transform duration-1000 ease-out group-hover:scale-102"
                  />
                  {/* Gentle gradient overlay balancing image clarity with text contrast */}
                  <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-950/50 to-slate-950/20" />
                  
                  {/* Content Container */}
                  <div className="absolute inset-0 flex items-center p-6 sm:p-12 md:p-16">
                    <div className="max-w-xl space-y-3 sm:space-y-4 bg-slate-950/30 backdrop-blur-xs p-5 sm:p-6 rounded-xl border border-white/10 shadow-lg">
                      <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-xs font-bold uppercase tracking-wider text-emerald-400 bg-emerald-950/80 border border-emerald-500/40 px-2.5 py-1 rounded-md shadow-xs">
                        <Zap className="w-3.5 h-3.5 fill-emerald-400" />
                        {b.name || 'SuShop Everyday Essentials'}
                      </span>
                      <h1 className="text-xl sm:text-3xl md:text-4xl font-black text-white tracking-tight leading-tight drop-shadow-md">
                        {b.title}
                      </h1>
                      {b.subtitle && (
                        <p className="text-xs sm:text-sm md:text-base text-slate-200 leading-relaxed font-medium drop-shadow-sm">
                          {b.subtitle}
                        </p>
                      )}
                      <div className="pt-2 flex flex-wrap gap-2.5 sm:gap-3">
                        <button
                          onClick={() => handleBannerClick(b)}
                          className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-4 py-2 sm:px-6 sm:py-2.5 rounded-lg shadow-md transition-all flex items-center gap-2 text-xs sm:text-sm cursor-pointer"
                        >
                          <span>{b.button_text || 'Shop Now'}</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => onNavigate('plp', { is_flash_sale: true })}
                          className="bg-white/15 hover:bg-white/25 backdrop-blur-xs text-white border border-white/20 font-bold px-4 py-2 sm:px-5 sm:py-2.5 rounded-lg transition-all text-xs sm:text-sm cursor-pointer"
                        >
                          View Flash Deals
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Navigation Arrows */}
              {banners.length > 1 && (
                <>
                  <button
                    onClick={handlePrevBanner}
                    className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-lg bg-slate-900/60 hover:bg-emerald-600 text-white flex items-center justify-center transition-all cursor-pointer backdrop-blur-xs border border-white/10 shadow-md opacity-80 group-hover:opacity-100"
                    aria-label="Previous Banner"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={handleNextBanner}
                    className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-lg bg-slate-900/60 hover:bg-emerald-600 text-white flex items-center justify-center transition-all cursor-pointer backdrop-blur-xs border border-white/10 shadow-md opacity-80 group-hover:opacity-100"
                    aria-label="Next Banner"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}

              {/* Pagination Dots */}
              {banners.length > 1 && (
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5">
                  {banners.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveBanner(i)}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        i === activeBanner ? 'w-6 bg-emerald-500 shadow-sm' : 'w-2 bg-white/40 hover:bg-white/70'
                      }`}
                      aria-label={`Go to slide ${i + 1}`}
                    />
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="min-h-[320px] flex items-center justify-center p-12 text-center text-slate-400">
              <div className="space-y-2">
                <Sparkles className="w-8 h-8 text-emerald-500 mx-auto animate-pulse" />
                <p className="text-sm font-semibold text-slate-300">SuShop Fresh Essentials & Groceries</p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 2. Brand Trust Badges Strip - Full Width */}
      <section className="w-full px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 bg-white p-5 rounded-lg border border-slate-200/90 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-[#37413F]">Doorstep Delivery in 60 Mins</h4>
              <p className="text-[11px] text-[#858E8B]">Fast chilled express fleet</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-[#37413F]">100% Quality & Freshness</h4>
              <p className="text-[11px] text-[#858E8B]">Certified farm-direct produce</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <RotateCcw className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-[#37413F]">7 Days Easy Return (RMA)</h4>
              <p className="text-[11px] text-[#858E8B]">Doorstep replacement or refund</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-[#37413F]">Multiple Secure Gateways</h4>
              <p className="text-[11px] text-[#858E8B]">bKash, Nagad, Cards & COD</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Flash Sales Section - Clean Light Background & Product Carousel */}
      <section className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-amber-50 border border-amber-200/80 flex items-center justify-center shrink-0">
              <Flame className="w-5 h-5 text-amber-500" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-rose-700 bg-rose-50 border border-rose-200/80 px-2 py-0.5 rounded">
                  Limited Time Offers
                </span>
              </div>
              <h2 className="text-xl font-black text-[#37413F] tracking-tight mt-1">
                Flash Sales - Up to 35% Off
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-4 flex-wrap">
            {/* Countdown timer ticker */}
            <div className="flex items-center gap-1.5 text-[#252B2A] font-mono font-bold text-xs">
              <span className="text-[11px] text-[#858E8B] uppercase tracking-wider mr-1 font-sans font-semibold">Ends In:</span>
              <div className="bg-white border border-slate-200 px-2 py-1 rounded shadow-2xs">{String(timeLeft.hours).padStart(2, '0')}h</div>
              <span className="text-[#858E8B]">:</span>
              <div className="bg-white border border-slate-200 px-2 py-1 rounded shadow-2xs">{String(timeLeft.minutes).padStart(2, '0')}m</div>
              <span className="text-[#858E8B]">:</span>
              <div className="bg-white border border-slate-200 px-2 py-1 rounded shadow-2xs">{String(timeLeft.seconds).padStart(2, '0')}s</div>
            </div>

            <button
              onClick={() => onNavigate('plp', { is_flash_sale: true })}
              className="text-xs font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1 cursor-pointer"
            >
              View All <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {loading ? (
          <div className="py-12 text-center text-xs text-[#858E8B]">Loading flash sale deals...</div>
        ) : (
          <ProductCarousel
            products={flashSaleProducts}
            onNavigate={onNavigate}
            autoPlayMs={4500}
          />
        )}
      </section>

      {/* 4. Newly Arrived Section */}
      <section className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-50 border border-emerald-200/80 flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <h2 className="text-xl font-black text-[#37413F] tracking-tight">Newly Arrived</h2>
              <p className="text-xs text-[#858E8B] mt-0.5">Fresh harvest &amp; newly stocked grocery essentials</p>
            </div>
          </div>
          <button
            onClick={() => onNavigate('plp', { sort_by: 'newest' })}
            className="text-xs font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1 cursor-pointer"
          >
            View All <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {loading ? (
          <div className="py-12 text-center text-xs text-[#858E8B]">Loading newly arrived products...</div>
        ) : (
          <ProductCarousel
            products={newArrivals}
            onNavigate={onNavigate}
            autoPlayMs={4800}
          />
        )}
      </section>

      {/* 5. Best Selling Products Section */}
      <section className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-50 border border-emerald-200/80 flex items-center justify-center shrink-0">
              <TrendingUp className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <h2 className="text-xl font-black text-[#37413F] tracking-tight">Best Selling Products</h2>
              <p className="text-xs text-[#858E8B] mt-0.5">Most popular everyday pantry & household favorites</p>
            </div>
          </div>
          <button
            onClick={() => onNavigate('plp', { sort_by: 'popularity' })}
            className="text-xs font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1 cursor-pointer"
          >
            View All <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {loading ? (
          <div className="py-12 text-center text-xs text-[#858E8B]">Loading best selling products...</div>
        ) : (
          <ProductCarousel
            products={bestSellingProducts}
            onNavigate={onNavigate}
            autoPlayMs={5000}
          />
        )}
      </section>

      {/* 6. Featured Products Section */}
      <section className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-50 border border-emerald-200/80 flex items-center justify-center shrink-0">
              <Award className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <h2 className="text-xl font-black text-[#37413F] tracking-tight">Featured Products</h2>
              <p className="text-xs text-[#858E8B] mt-0.5">Selected top-quality groceries curated for your kitchen</p>
            </div>
          </div>
          <button
            onClick={() => onNavigate('plp', { is_featured: true })}
            className="text-xs font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1 cursor-pointer"
          >
            View All <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {loading ? (
          <div className="py-12 text-center text-xs text-[#858E8B]">Loading featured products...</div>
        ) : (
          <ProductCarousel
            products={featuredProducts}
            onNavigate={onNavigate}
            autoPlayMs={5200}
          />
        )}
      </section>
      </div>
    </div>
  );
}
