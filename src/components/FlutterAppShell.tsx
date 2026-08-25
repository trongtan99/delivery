import React, { useState } from 'react';
import {
  Smartphone,
  Monitor,
  Tablet,
  Home,
  Layers,
  ShoppingBag,
  Package,
  User,
  Search,
  Bot,
  PhoneCall,
  Sparkles,
  TreePine,
  ShieldCheck,
  Zap,
  MessageCircle
} from 'lucide-react';
import { PINEWOODS_CONTACT } from '../data/products';

export type ViewMode = 'mobile' | 'desktop' | 'tablet';
export type ActiveTab = 'home' | 'products' | 'orders' | 'account';

interface FlutterAppShellProps {
  viewMode: ViewMode;
  onChangeViewMode: (mode: ViewMode) => void;
  activeTab: ActiveTab;
  onChangeTab: (tab: ActiveTab) => void;
  cartItemCount: number;
  onOpenCart: () => void;
  onOpenConsultant: () => void;
  onOpenSearch: () => void;
  children: React.ReactNode;
}

export const FlutterAppShell: React.FC<FlutterAppShellProps> = ({
  viewMode,
  onChangeViewMode,
  activeTab,
  onChangeTab,
  cartItemCount,
  onOpenCart,
  onOpenConsultant,
  onOpenSearch,
  children,
}) => {
  // Mobile frame status bar time
  const [currentTime] = useState(() => {
    const d = new Date();
    return `${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}`;
  });

  return (
    <div className="min-h-screen bg-stone-900 flex flex-col items-center selection:bg-emerald-700 selection:text-white font-['Plus_Jakarta_Sans',sans-serif]">
      {/* Top Device / View Mode Switcher Header */}
      <header className="w-full bg-stone-950/90 backdrop-blur-md border-b border-stone-800 px-4 py-2.5 flex items-center justify-between z-30 sticky top-0">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-emerald-800 text-white flex items-center justify-center font-black text-xs shadow-xs">
            PW
          </div>
          <div>
            <div className="text-xs font-black text-white tracking-wide flex items-center gap-1.5">
              <span>PINE WOODS VIETNAM</span>
              <span className="bg-emerald-900/80 text-emerald-300 text-[10px] px-2 py-0.2 rounded-full font-bold border border-emerald-700/60 hidden sm:inline">
                Flutter UI & Web Store
              </span>
            </div>
            <div className="text-[10px] text-stone-400 hidden md:block">
              {PINEWOODS_CONTACT.tagline}
            </div>
          </div>
        </div>

        {/* View mode toggle controls */}
        <div className="flex items-center bg-stone-800/80 p-1 rounded-xl border border-stone-700">
          <button
            onClick={() => onChangeViewMode('mobile')}
            className={`px-3 py-1 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all ${
              viewMode === 'mobile'
                ? 'bg-emerald-800 text-white shadow-sm'
                : 'text-stone-400 hover:text-white'
            }`}
            title="Chế độ ứng dụng di động Flutter (Mobile Frame)"
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">App Flutter</span>
          </button>

          <button
            onClick={() => onChangeViewMode('tablet')}
            className={`px-3 py-1 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all ${
              viewMode === 'tablet'
                ? 'bg-emerald-800 text-white shadow-sm'
                : 'text-stone-400 hover:text-white'
            }`}
            title="Chế độ Tablet / iPad"
          >
            <Tablet className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Tablet</span>
          </button>

          <button
            onClick={() => onChangeViewMode('desktop')}
            className={`px-3 py-1 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all ${
              viewMode === 'desktop'
                ? 'bg-emerald-800 text-white shadow-sm'
                : 'text-stone-400 hover:text-white'
            }`}
            title="Chế độ Web Store đầy đủ màn hình"
          >
            <Monitor className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Toàn màn hình</span>
          </button>
        </div>

        {/* Right quick contact & hotline */}
        <div className="flex items-center gap-2">
          <a
            href={`tel:${PINEWOODS_CONTACT.hotline}`}
            className="hidden lg:flex items-center gap-1.5 text-xs text-stone-300 hover:text-emerald-400 transition-colors"
          >
            <PhoneCall className="w-3.5 h-3.5 text-emerald-500" />
            <span>Hotline: {PINEWOODS_CONTACT.hotline}</span>
          </a>

          <button
            onClick={onOpenConsultant}
            className="px-3 py-1.5 rounded-xl bg-emerald-700/30 hover:bg-emerald-700/50 border border-emerald-600/50 text-emerald-300 text-xs font-bold flex items-center gap-1.5 transition-all shadow-xs"
          >
            <Bot className="w-3.5 h-3.5 text-emerald-300" />
            <span className="hidden sm:inline">AI Tư Vấn</span>
          </button>
        </div>
      </header>

      {/* Main Container based on selected ViewMode */}
      <main
        className={`w-full transition-all duration-300 my-auto ${
          viewMode === 'mobile'
            ? 'max-w-[430px] my-4 sm:my-8 px-2 sm:px-0'
            : viewMode === 'tablet'
            ? 'max-w-3xl my-4 sm:my-6 px-3'
            : 'w-full max-w-7xl px-3 sm:px-6 my-0'
        }`}
      >
        {/* Mobile / Tablet Flutter Device Frame */}
        <div
          className={`relative bg-stone-50 overflow-hidden flex flex-col transition-all duration-300 ${
            viewMode === 'mobile'
              ? 'rounded-[44px] border-[10px] border-stone-800 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.7)] h-[880px] max-h-[92vh]'
              : viewMode === 'tablet'
              ? 'rounded-[32px] border-[8px] border-stone-800 shadow-2xl h-[860px] max-h-[92vh]'
              : 'min-h-[calc(100vh-60px)] shadow-lg'
          }`}
        >
          {/* Mobile Notch & Status Bar (Only in mobile/tablet mode) */}
          {(viewMode === 'mobile' || viewMode === 'tablet') && (
            <div className="bg-emerald-950 text-white px-6 pt-3 pb-2 flex items-center justify-between text-xs select-none shrink-0 z-20">
              <span className="font-bold font-mono tracking-tight">{currentTime}</span>
              
              {/* Dynamic Island / Speaker Pill */}
              <div className="w-24 h-4 bg-black rounded-full flex items-center justify-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500/80 animate-pulse" />
                <span className="w-2.5 h-2.5 rounded-full bg-stone-900 border border-stone-700" />
              </div>

              <div className="flex items-center gap-1.5 text-[10px] font-bold">
                <span>5G</span>
                <span>100%</span>
              </div>
            </div>
          )}

          {/* Top Flutter App Bar */}
          <div className="bg-white/95 backdrop-blur-md border-b border-stone-200 px-4 py-3 sticky top-0 z-20 flex items-center justify-between shrink-0 shadow-xs">
            <div
              onClick={() => onChangeTab('home')}
              className="flex items-center gap-2.5 cursor-pointer select-none"
            >
              <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-emerald-800 to-emerald-950 text-white flex items-center justify-center shadow-md shadow-emerald-900/20">
                <TreePine className="w-5 h-5 text-emerald-300" />
              </div>
              <div>
                <div className="text-xs sm:text-sm font-black text-stone-900 tracking-tight flex items-center gap-1">
                  <span>PINE WOODS</span>
                </div>
                <div className="text-[10px] text-emerald-800 font-semibold uppercase tracking-wider">
                  Gia Dụng Thông Minh
                </div>
              </div>
            </div>

            {/* Header Right Actions */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              <button
                onClick={() => {
                  onChangeTab('products');
                  onOpenSearch();
                }}
                className="p-2 rounded-xl text-stone-600 hover:bg-stone-100 transition-colors"
                title="Tìm kiếm sản phẩm"
              >
                <Search className="w-5 h-5" />
              </button>

              <button
                onClick={onOpenConsultant}
                className="p-2 rounded-xl text-emerald-800 hover:bg-emerald-50 transition-colors relative"
                title="PineWoods AI"
              >
                <Bot className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-emerald-500 ring-2 ring-white" />
              </button>

              <button
                onClick={onOpenCart}
                id="btn-app-cart-badge"
                className="p-2 rounded-xl text-stone-800 hover:bg-stone-100 transition-colors relative"
                title="Giỏ hàng"
              >
                <ShoppingBag className="w-5 h-5" />
                {cartItemCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-5 h-5 rounded-full bg-rose-500 text-white font-black text-[10px] flex items-center justify-center shadow-md animate-scaleUp">
                    {cartItemCount}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Scrollable Body Content */}
          <div className="flex-1 overflow-y-auto px-3.5 sm:px-6 pt-4 pb-20 sm:pb-24">
            {children}
          </div>

          {/* Flutter-style Bottom Navigation Bar */}
          <nav
            id="flutter-bottom-nav"
            className="bg-white/95 backdrop-blur-md border-t border-stone-200/90 px-2 py-1.5 flex items-center justify-around shrink-0 z-20 shadow-lg"
          >
            {/* Tab: Home */}
            <button
              onClick={() => onChangeTab('home')}
              className={`flex flex-col items-center py-1 px-3 rounded-2xl transition-all ${
                activeTab === 'home'
                  ? 'text-emerald-800 font-extrabold scale-105'
                  : 'text-stone-500 hover:text-stone-800 font-medium'
              }`}
            >
              <div
                className={`p-1 rounded-xl transition-colors ${
                  activeTab === 'home' ? 'bg-emerald-50 text-emerald-800' : ''
                }`}
              >
                <Home className="w-5 h-5" />
              </div>
              <span className="text-[10px] mt-0.5">Trang chủ</span>
            </button>

            {/* Tab: Products */}
            <button
              onClick={() => onChangeTab('products')}
              className={`flex flex-col items-center py-1 px-3 rounded-2xl transition-all ${
                activeTab === 'products'
                  ? 'text-emerald-800 font-extrabold scale-105'
                  : 'text-stone-500 hover:text-stone-800 font-medium'
              }`}
            >
              <div
                className={`p-1 rounded-xl transition-colors ${
                  activeTab === 'products' ? 'bg-emerald-50 text-emerald-800' : ''
                }`}
              >
                <Layers className="w-5 h-5" />
              </div>
              <span className="text-[10px] mt-0.5">Sản phẩm</span>
            </button>

            {/* Center Quick Cart Action / Button */}
            <button
              onClick={onOpenCart}
              className="relative -top-3 flex flex-col items-center group"
            >
              <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-emerald-800 to-emerald-950 text-white flex items-center justify-center shadow-lg shadow-emerald-950/30 group-active:scale-95 transition-transform">
                <ShoppingBag className="w-5 h-5" />
                {cartItemCount > 0 && (
                  <span className="absolute top-0 right-0 w-5 h-5 rounded-full bg-rose-500 text-white font-black text-[10px] flex items-center justify-center border-2 border-white shadow-xs">
                    {cartItemCount}
                  </span>
                )}
              </div>
              <span className="text-[10px] font-bold text-stone-700 mt-0.5">Giỏ hàng</span>
            </button>

            {/* Tab: Orders */}
            <button
              onClick={() => onChangeTab('orders')}
              className={`flex flex-col items-center py-1 px-3 rounded-2xl transition-all ${
                activeTab === 'orders'
                  ? 'text-emerald-800 font-extrabold scale-105'
                  : 'text-stone-500 hover:text-stone-800 font-medium'
              }`}
            >
              <div
                className={`p-1 rounded-xl transition-colors ${
                  activeTab === 'orders' ? 'bg-emerald-50 text-emerald-800' : ''
                }`}
              >
                <Package className="w-5 h-5" />
              </div>
              <span className="text-[10px] mt-0.5">Đơn hàng</span>
            </button>

            {/* Tab: Account */}
            <button
              onClick={() => onChangeTab('account')}
              className={`flex flex-col items-center py-1 px-3 rounded-2xl transition-all ${
                activeTab === 'account'
                  ? 'text-emerald-800 font-extrabold scale-105'
                  : 'text-stone-500 hover:text-stone-800 font-medium'
              }`}
            >
              <div
                className={`p-1 rounded-xl transition-colors ${
                  activeTab === 'account' ? 'bg-emerald-50 text-emerald-800' : ''
                }`}
              >
                <User className="w-5 h-5" />
              </div>
              <span className="text-[10px] mt-0.5">Hội viên</span>
            </button>
          </nav>

          {/* Bottom Home Indicator Bar (Mobile frame only) */}
          {(viewMode === 'mobile' || viewMode === 'tablet') && (
            <div className="bg-white py-1 flex items-center justify-center shrink-0">
              <div className="w-32 h-1 bg-stone-300 rounded-full" />
            </div>
          )}
        </div>
      </main>

      {/* Footer Info for PineWoods Vietnam */}
      <footer className="w-full text-center py-4 text-xs text-stone-500 border-t border-stone-800 mt-auto bg-stone-950">
        <p>
          © 2026 Pine Woods Vietnam. Showroom: 51 K-Town, Vinhomes Ocean Park 2, Văn Giang, Hưng Yên.
        </p>
        <p className="text-stone-400 mt-0.5">
          Hotline CSKH: 096 878 31 88 • Email: pinewoods68@gmail.com
        </p>
      </footer>
    </div>
  );
};
