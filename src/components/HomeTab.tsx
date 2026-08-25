import React, { useState, useEffect } from 'react';
import { Product } from '../types';
import { CATEGORIES } from '../data/products';
import { ProductCard } from './ProductCard';
import {
  Sparkles,
  Flame,
  Truck,
  ShieldCheck,
  RotateCcw,
  Headphones,
  ArrowRight,
  Clock,
  CheckCircle,
  Tag,
  Star,
  ChevronRight,
  Zap,
  ShoppingBag,
  Award
} from 'lucide-react';

interface HomeTabProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product, e: React.MouseEvent) => void;
  onSelectCategory: (categoryId: string) => void;
  onOpenConsultant: () => void;
}

export const HomeTab: React.FC<HomeTabProps> = ({
  products,
  onSelectProduct,
  onAddToCart,
  onSelectCategory,
  onOpenConsultant,
}) => {
  // Flash sale countdown timer state (mock ticking timer)
  const [timeLeft, setTimeLeft] = useState({
    hours: 5,
    minutes: 42,
    seconds: 19,
  });

  const [activeBanner, setActiveBanner] = useState(0);

  const banners = [
    {
      title: 'Pine Woods Vietnam',
      subtitle: 'Tiện ích cho cuộc sống thông minh & không gian gọn gàng',
      highlight: 'Ưu đãi tới 39% + Freeship',
      cta: 'Khám Phá Ngay',
      bgGradient: 'from-emerald-900 via-emerald-800 to-stone-900',
      badge: 'Bộ Sưu Tập 2026',
      image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=800&auto=format&fit=crop',
    },
    {
      title: 'Nhà Bếp Thông Minh',
      subtitle: 'Rổ vo gạo 360°, máy làm sữa hạt NutriPro & máy xay mini',
      highlight: 'Đổi trả 15 ngày & Đồng kiểm',
      cta: 'Xem Sản Phẩm Bếp',
      bgGradient: 'from-amber-900 via-stone-900 to-stone-950',
      badge: 'Top Bán Chạy',
      image: 'https://images.unsplash.com/photo-1590794056226-79ef3a8147e1?q=80&w=800&auto=format&fit=crop',
    },
    {
      title: 'Hộp Sắp Xếp & Khay Lăn Trứng',
      subtitle: 'Tối ưu 70% không gian tủ lạnh & bàn trang điểm',
      highlight: 'Nhựa AS/Acrylic cao cấp chuẩn y tế',
      cta: 'Xem Bộ Sưu Tập',
      bgGradient: 'from-teal-900 via-emerald-950 to-stone-900',
      badge: 'Giải Pháp Tối Giản',
      image: 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?q=80&w=800&auto=format&fit=crop',
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return { hours: 12, minutes: 0, seconds: 0 };
      });
    }, 1000);

    const bannerTimer = setInterval(() => {
      setActiveBanner((prev) => (prev + 1) % banners.length);
    }, 5000);

    return () => {
      clearInterval(timer);
      clearInterval(bannerTimer);
    };
  }, [banners.length]);

  const flashSaleProducts = products.filter((p) => p.isFlashSale).slice(0, 4);
  const bestSellers = products.filter((p) => p.isBestSeller).slice(0, 4);
  const kitchenProducts = products.filter((p) => p.category === 'kitchen').slice(0, 4);

  return (
    <div className="space-y-6 pb-12 animate-fadeIn">
      {/* Dynamic Hero Banner Slider */}
      <div className="relative rounded-3xl overflow-hidden shadow-xl">
        <div
          className={`relative p-6 sm:p-8 bg-gradient-to-r ${banners[activeBanner].bgGradient} text-white min-h-[220px] sm:min-h-[260px] flex flex-col justify-between transition-all duration-700`}
        >
          {/* Background image overlay */}
          <div className="absolute right-0 top-0 bottom-0 w-1/2 opacity-25 overflow-hidden pointer-events-none hidden sm:block">
            <img
              src={banners[activeBanner].image}
              alt=""
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
          </div>

          <div className="relative z-10 max-w-md space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-white/20 backdrop-blur-md text-emerald-300 border border-white/20">
              <Sparkles className="w-3.5 h-3.5" />
              {banners[activeBanner].badge}
            </span>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight leading-tight">
              {banners[activeBanner].title}
            </h1>
            <p className="text-xs sm:text-sm text-stone-200 line-clamp-2">
              {banners[activeBanner].subtitle}
            </p>
            <div className="pt-2 flex items-center gap-3">
              <span className="text-xs font-bold text-amber-300 bg-amber-400/20 px-2.5 py-1 rounded-md border border-amber-400/30">
                {banners[activeBanner].highlight}
              </span>
            </div>
          </div>

          {/* Banner bottom action & dots */}
          <div className="relative z-10 pt-4 flex items-center justify-between">
            <button
              onClick={() => onSelectCategory('all')}
              className="px-4 py-2 rounded-xl bg-white text-stone-900 font-bold text-xs hover:bg-stone-100 flex items-center gap-1.5 shadow-md active:scale-95 transition-all"
            >
              <span>{banners[activeBanner].cta}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            {/* Slider Dots */}
            <div className="flex gap-1.5">
              {banners.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveBanner(idx)}
                  className={`h-2 rounded-full transition-all ${
                    activeBanner === idx ? 'w-6 bg-white' : 'w-2 bg-white/40'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Trust Badges Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <div className="bg-white p-3 rounded-2xl border border-stone-200/80 flex items-center gap-2.5 shadow-xs">
          <div className="w-8 h-8 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-800 shrink-0">
            <ShieldCheck className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs font-bold text-stone-900">Chính Hãng 100%</div>
            <div className="text-[10px] text-stone-500">Bảo hành 12-24 tháng</div>
          </div>
        </div>

        <div className="bg-white p-3 rounded-2xl border border-stone-200/80 flex items-center gap-2.5 shadow-xs">
          <div className="w-8 h-8 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-800 shrink-0">
            <RotateCcw className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs font-bold text-stone-900">Đổi Trả 15 Ngày</div>
            <div className="text-[10px] text-stone-500">Miễn phí nếu có lỗi</div>
          </div>
        </div>

        <div className="bg-white p-3 rounded-2xl border border-stone-200/80 flex items-center gap-2.5 shadow-xs">
          <div className="w-8 h-8 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-800 shrink-0">
            <Truck className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs font-bold text-stone-900">Giao Nhanh 1-2 Ngày</div>
            <div className="text-[10px] text-stone-500">Đồng kiểm khi nhận</div>
          </div>
        </div>

        <div className="bg-white p-3 rounded-2xl border border-stone-200/80 flex items-center gap-2.5 shadow-xs">
          <div className="w-8 h-8 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-800 shrink-0">
            <Headphones className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs font-bold text-stone-900">Hotline 24/7</div>
            <div className="text-[10px] text-stone-500">096 878 31 88</div>
          </div>
        </div>
      </div>

      {/* Category Quick Grid */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-extrabold text-stone-900">
            Danh Mục Tiện Ích
          </h2>
          <button
            onClick={() => onSelectCategory('all')}
            className="text-xs font-semibold text-emerald-800 hover:text-emerald-950 flex items-center gap-1"
          >
            <span>Xem tất cả</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {CATEGORIES.filter((c) => c.id !== 'all').map((cat) => (
            <div
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className="group bg-white p-4 rounded-2xl border border-stone-200/80 hover:border-emerald-700/50 hover:shadow-md cursor-pointer transition-all duration-300 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-800 group-hover:bg-emerald-800 group-hover:text-white flex items-center justify-center transition-colors">
                  <Sparkles className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-bold text-stone-400 group-hover:text-emerald-700">
                  {cat.count} SP
                </span>
              </div>
              <div>
                <h3 className="font-bold text-xs text-stone-900 group-hover:text-emerald-800 transition-colors">
                  {cat.name}
                </h3>
                <p className="text-[10px] text-stone-400 line-clamp-1 mt-0.5">
                  {cat.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Flash Sale Section with Countdown */}
      <div className="bg-gradient-to-br from-rose-500/10 via-amber-500/10 to-stone-50 rounded-3xl p-4 sm:p-5 border border-rose-200">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-rose-500 text-white flex items-center justify-center shadow-md animate-pulse">
              <Flame className="w-5 h-5 fill-white" />
            </div>
            <div>
              <h2 className="text-base font-black text-stone-900 tracking-tight flex items-center gap-2">
                <span>FLASH SALE GIỜ VÀNG</span>
                <span className="text-xs bg-rose-500 text-white px-2 py-0.5 rounded-md font-bold">
                  GIẢM TỚI 39%
                </span>
              </h2>
            </div>
          </div>

          {/* Countdown Clock */}
          <div className="flex items-center gap-1.5 text-xs font-bold">
            <span className="text-stone-600 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-rose-500" /> Kết thúc sau:
            </span>
            <div className="flex items-center gap-1 font-mono text-white">
              <span className="bg-stone-900 px-2 py-1 rounded-md text-xs">
                {String(timeLeft.hours).padStart(2, '0')}
              </span>
              <span className="text-stone-900">:</span>
              <span className="bg-stone-900 px-2 py-1 rounded-md text-xs">
                {String(timeLeft.minutes).padStart(2, '0')}
              </span>
              <span className="text-stone-900">:</span>
              <span className="bg-rose-600 px-2 py-1 rounded-md text-xs">
                {String(timeLeft.seconds).padStart(2, '0')}
              </span>
            </div>
          </div>
        </div>

        {/* Flash sale products grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {flashSaleProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelect={onSelectProduct}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      </div>

      {/* AI Consultant Banner */}
      <div
        onClick={onOpenConsultant}
        className="bg-gradient-to-r from-emerald-800 to-teal-900 text-white p-4 sm:p-5 rounded-3xl flex items-center justify-between shadow-lg cursor-pointer hover:shadow-xl transition-all group"
      >
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-emerald-200 border border-white/20 shrink-0 group-hover:scale-105 transition-transform">
            <Zap className="w-6 h-6 fill-emerald-300" />
          </div>
          <div>
            <div className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider bg-emerald-400/20 text-emerald-300 px-2 py-0.5 rounded-md mb-0.5">
              PineWoods AI Assistant
            </div>
            <h3 className="font-bold text-sm sm:text-base">
              Bạn Cần Tư Vấn Thiết Bị Cho Gian Bếp Hoặc Phòng Tắm?
            </h3>
            <p className="text-xs text-stone-200 mt-0.5 line-clamp-1">
              Nhận gợi ý combo sản phẩm tối ưu diện tích và hướng dẫn sử dụng chi tiết
            </p>
          </div>
        </div>

        <button className="hidden sm:flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white text-emerald-950 font-bold text-xs shadow-md shrink-0">
          <span>Tư Vấn Ngay</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Best Sellers Section */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-amber-500" />
            <h2 className="text-base font-extrabold text-stone-900">
              Sản Phẩm Bán Chạy Nhất PineWoods
            </h2>
          </div>
          <button
            onClick={() => onSelectCategory('all')}
            className="text-xs font-semibold text-emerald-800 hover:text-emerald-950 flex items-center gap-1"
          >
            <span>Tất cả</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {bestSellers.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelect={onSelectProduct}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      </div>

      {/* Kitchen Highlights Section */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-emerald-700" />
            <h2 className="text-base font-extrabold text-stone-900">
              Thiết Bị Nhà Bếp Tiện Ích
            </h2>
          </div>
          <button
            onClick={() => onSelectCategory('kitchen')}
            className="text-xs font-semibold text-emerald-800 hover:text-emerald-950 flex items-center gap-1"
          >
            <span>Xem thêm</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {kitchenProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelect={onSelectProduct}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      </div>

      {/* Customer Reviews Spotlight */}
      <div className="bg-white rounded-3xl p-5 border border-stone-200/80 space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-extrabold text-stone-900 text-sm">
              Khách Hàng Nói Gì Về PineWoods?
            </h3>
            <p className="text-xs text-stone-500">
              Hơn 10.000+ gia đình đã tin dùng sản phẩm của chúng tôi
            </p>
          </div>
          <div className="flex items-center gap-1 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-xl text-xs font-bold text-amber-900">
            <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
            <span>4.9 / 5.0</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
          <div className="p-3 bg-stone-50 rounded-2xl border border-stone-200/60 text-xs space-y-2">
            <div className="flex items-center gap-1 text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3 h-3 fill-amber-400" />
              ))}
            </div>
            <p className="text-stone-700 italic">
              "Rổ vo gạo 360 độ dùng thích mê, không sợ rơi hạt nào ra chậu. Giao hàng Vinhomes Ocean Park nhanh như chớp!"
            </p>
            <div className="text-[11px] font-bold text-stone-900">Chị Hoàng Yến (Hà Nội)</div>
          </div>

          <div className="p-3 bg-stone-50 rounded-2xl border border-stone-200/60 text-xs space-y-2">
            <div className="flex items-center gap-1 text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3 h-3 fill-amber-400" />
              ))}
            </div>
            <p className="text-stone-700 italic">
              "Máy sữa hạt NutriPro nấu rất mịn, không cần lọc lại. Hẹn giờ sáng dậy là có sữa ấm uống liền."
            </p>
            <div className="text-[11px] font-bold text-stone-900">Anh Quốc Bảo (TP.HCM)</div>
          </div>

          <div className="p-3 bg-stone-50 rounded-2xl border border-stone-200/60 text-xs space-y-2">
            <div className="flex items-center gap-1 text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3 h-3 fill-amber-400" />
              ))}
            </div>
            <p className="text-stone-700 italic">
              "Kệ dán tường phòng tắm chắc nịch, đựng 4 chai dầu gội nặng trịch vẫn êm re. Đóng gói rất chu đáo."
            </p>
            <div className="text-[11px] font-bold text-stone-900">Chị Thu Hương (Đà Nẵng)</div>
          </div>
        </div>
      </div>
    </div>
  );
};
