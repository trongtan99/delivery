import React, { useState } from 'react';
import { Product, ProductVariant } from '../types';
import { formatCurrencyVND, formatNumber } from '../utils/formatters';
import {
  X,
  Star,
  ShieldCheck,
  Truck,
  RotateCcw,
  ShoppingBag,
  Zap,
  Check,
  Heart,
  Share2,
  ChevronRight,
  Info,
  PhoneCall,
  ThumbsUp
} from 'lucide-react';

interface ProductDetailModalProps {
  product: Product;
  onClose: () => void;
  onAddToCart: (product: Product, variant?: ProductVariant, quantity?: number) => void;
  onBuyNow: (product: Product, variant?: ProductVariant, quantity?: number) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToCart,
  onBuyNow,
}) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | undefined>(
    product.variants?.options[0]
  );
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'desc' | 'specs' | 'reviews'>('desc');
  const [isFavorited, setIsFavorited] = useState(false);
  const [copiedToast, setCopiedToast] = useState(false);

  const currentPrice = product.price + (selectedVariant?.priceModifier || 0);
  const currentOriginalPrice = product.originalPrice + (selectedVariant?.priceModifier || 0);

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopiedToast(true);
    setTimeout(() => setCopiedToast(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-xs p-0 sm:p-4 overflow-y-auto animate-fadeIn">
      <div
        id="product-detail-modal"
        className="relative w-full max-w-3xl bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl max-h-[92vh] sm:max-h-[88vh] flex flex-col overflow-hidden animate-slideUp"
      >
        {/* Header Bar */}
        <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-md px-4 py-3 border-b border-stone-200 flex items-center justify-between">
          <span className="text-xs font-semibold text-emerald-800 uppercase tracking-wider bg-emerald-50 px-2.5 py-1 rounded-full">
            {product.categoryName}
          </span>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsFavorited(!isFavorited)}
              className={`p-2 rounded-full transition-colors ${
                isFavorited ? 'text-rose-500 bg-rose-50' : 'text-stone-500 hover:bg-stone-100'
              }`}
              title="Yêu thích"
            >
              <Heart className={`w-5 h-5 ${isFavorited ? 'fill-rose-500' : ''}`} />
            </button>
            <button
              onClick={handleShare}
              className="p-2 rounded-full text-stone-500 hover:bg-stone-100 transition-colors relative"
              title="Chia sẻ liên kết"
            >
              <Share2 className="w-5 h-5" />
              {copiedToast && (
                <span className="absolute -bottom-7 right-0 text-[10px] bg-stone-900 text-white px-2 py-0.5 rounded shadow whitespace-nowrap">
                  Đã copy link!
                </span>
              )}
            </button>
            <button
              onClick={onClose}
              id="btn-close-detail"
              className="p-2 rounded-full text-stone-500 hover:bg-stone-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto flex-1 p-4 sm:p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            {/* Gallery */}
            <div className="space-y-3">
              <div className="relative w-full pt-[90%] bg-stone-100 rounded-2xl overflow-hidden border border-stone-200 shadow-inner">
                <img
                  src={product.images[activeImageIndex] || product.thumbnail}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                {product.discountPercent > 0 && (
                  <span className="absolute top-3 left-3 bg-rose-500 text-white text-xs font-extrabold px-2.5 py-1 rounded-full shadow-md">
                    Tiết kiệm {product.discountPercent}%
                  </span>
                )}
              </div>

              {/* Thumbnails */}
              {product.images.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {product.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImageIndex(idx)}
                      className={`relative w-16 h-16 rounded-xl overflow-hidden border-2 transition-all flex-shrink-0 ${
                        activeImageIndex === idx
                          ? 'border-emerald-700 ring-2 ring-emerald-700/20'
                          : 'border-stone-200 opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={img}
                        alt=""
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Info */}
            <div className="flex flex-col space-y-4">
              <div>
                <h1 className="text-lg sm:text-xl font-bold text-stone-900 leading-tight">
                  {product.name}
                </h1>
                
                {/* Rating & Sold count */}
                <div className="flex items-center gap-3 mt-2 text-sm">
                  <div className="flex items-center gap-1 bg-amber-50 text-amber-900 px-2 py-0.5 rounded-md font-bold text-xs border border-amber-200/60">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span>{product.rating}</span>
                  </div>
                  <span className="text-stone-500 text-xs">
                    {product.reviewCount} đánh giá
                  </span>
                  <span className="text-stone-300">•</span>
                  <span className="text-emerald-700 text-xs font-semibold">
                    Đã bán {formatNumber(product.soldCount)}+
                  </span>
                </div>
              </div>

              {/* Pricing Box */}
              <div className="bg-stone-50 rounded-2xl p-3.5 border border-stone-200/80 flex items-baseline justify-between">
                <div>
                  <div className="text-2xl font-extrabold text-emerald-800">
                    {formatCurrencyVND(currentPrice)}
                  </div>
                  {currentOriginalPrice > currentPrice && (
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-xs text-stone-400 line-through">
                        {formatCurrencyVND(currentOriginalPrice)}
                      </span>
                      <span className="text-[11px] font-bold text-rose-600 bg-rose-50 px-1.5 py-0.2 rounded">
                        -{product.discountPercent}%
                      </span>
                    </div>
                  )}
                </div>
                <div className="text-right">
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 bg-emerald-100/60 px-2 py-1 rounded-md">
                    <ShieldCheck className="w-3.5 h-3.5" /> Chính Hãng 100%
                  </span>
                </div>
              </div>

              {/* Variants Selector */}
              {product.variants && (
                <div className="space-y-2">
                  <label className="text-xs font-bold text-stone-700 uppercase tracking-wider flex items-center justify-between">
                    <span>
                      {product.variants.type === 'color' ? 'Màu sắc:' : 'Phân loại:'}
                    </span>
                    <span className="text-emerald-800 font-semibold lowercase">
                      {selectedVariant?.name}
                    </span>
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {product.variants.options.map((variant) => (
                      <button
                        key={variant.id}
                        onClick={() => setSelectedVariant(variant)}
                        className={`px-3 py-2 text-xs font-medium rounded-xl border transition-all flex items-center gap-1.5 ${
                          selectedVariant?.id === variant.id
                            ? 'bg-emerald-800 text-white border-emerald-800 shadow-sm'
                            : 'bg-white text-stone-700 border-stone-200 hover:border-stone-400'
                        }`}
                      >
                        {selectedVariant?.id === variant.id && <Check className="w-3.5 h-3.5" />}
                        <span>{variant.name}</span>
                        {variant.priceModifier && variant.priceModifier > 0 && (
                          <span className="text-[10px] opacity-80">
                            (+{formatCurrencyVND(variant.priceModifier)})
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity Selector */}
              <div className="flex items-center justify-between py-2 border-y border-stone-200">
                <span className="text-xs font-bold text-stone-700 uppercase tracking-wider">
                  Số lượng:
                </span>
                <div className="flex items-center border border-stone-200 rounded-xl overflow-hidden bg-white shadow-xs">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1}
                    className="w-8 h-8 flex items-center justify-center text-stone-600 hover:bg-stone-100 disabled:opacity-30"
                  >
                    -
                  </button>
                  <span className="w-10 text-center text-sm font-bold text-stone-800">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(Math.min(product.stockCount, quantity + 1))}
                    disabled={quantity >= product.stockCount}
                    className="w-8 h-8 flex items-center justify-center text-stone-600 hover:bg-stone-100 disabled:opacity-30"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Commitments list */}
              <div className="grid grid-cols-2 gap-2 text-xs text-stone-600 pt-1">
                <div className="flex items-center gap-1.5 bg-stone-50 p-2 rounded-xl border border-stone-200/60">
                  <Truck className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>Giao nhanh 1-2 ngày</span>
                </div>
                <div className="flex items-center gap-1.5 bg-stone-50 p-2 rounded-xl border border-stone-200/60">
                  <RotateCcw className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>Đổi trả 15 ngày</span>
                </div>
                <div className="flex items-center gap-1.5 bg-stone-50 p-2 rounded-xl border border-stone-200/60">
                  <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>Đồng kiểm khi nhận</span>
                </div>
                <div className="flex items-center gap-1.5 bg-stone-50 p-2 rounded-xl border border-stone-200/60">
                  <PhoneCall className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>Hotline: 0968783188</span>
                </div>
              </div>
            </div>
          </div>

          {/* Details & Specs Tabs */}
          <div className="pt-4 border-t border-stone-200">
            <div className="flex border-b border-stone-200 gap-6">
              <button
                onClick={() => setActiveTab('desc')}
                className={`pb-3 text-sm font-bold transition-colors relative ${
                  activeTab === 'desc'
                    ? 'text-emerald-800'
                    : 'text-stone-500 hover:text-stone-800'
                }`}
              >
                Mô tả chi tiết
                {activeTab === 'desc' && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-800 rounded-full" />
                )}
              </button>
              <button
                onClick={() => setActiveTab('specs')}
                className={`pb-3 text-sm font-bold transition-colors relative ${
                  activeTab === 'specs'
                    ? 'text-emerald-800'
                    : 'text-stone-500 hover:text-stone-800'
                }`}
              >
                Thông số kỹ thuật
                {activeTab === 'specs' && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-800 rounded-full" />
                )}
              </button>
              <button
                onClick={() => setActiveTab('reviews')}
                className={`pb-3 text-sm font-bold transition-colors relative ${
                  activeTab === 'reviews'
                    ? 'text-emerald-800'
                    : 'text-stone-500 hover:text-stone-800'
                }`}
              >
                Đánh giá ({product.reviews.length})
                {activeTab === 'reviews' && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-800 rounded-full" />
                )}
              </button>
            </div>

            <div className="py-4">
              {activeTab === 'desc' && (
                <div className="space-y-4 text-sm text-stone-700 leading-relaxed">
                  <p className="whitespace-pre-line">{product.description}</p>
                  
                  <div className="bg-emerald-50/70 rounded-2xl p-4 border border-emerald-200/70 space-y-2">
                    <h4 className="font-bold text-emerald-900 text-xs uppercase tracking-wider">
                      Đặc điểm nổi bật của sản phẩm:
                    </h4>
                    <ul className="space-y-1.5">
                      {product.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-stone-800">
                          <Check className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {activeTab === 'specs' && (
                <div className="bg-stone-50 rounded-2xl overflow-hidden border border-stone-200">
                  <table className="w-full text-xs sm:text-sm">
                    <tbody>
                      <tr className="border-b border-stone-200/80">
                        <td className="px-4 py-2.5 font-medium text-stone-500 w-1/3 bg-stone-100/60">
                          Thương hiệu
                        </td>
                        <td className="px-4 py-2.5 font-semibold text-stone-800">
                          {product.specs.brand}
                        </td>
                      </tr>
                      <tr className="border-b border-stone-200/80">
                        <td className="px-4 py-2.5 font-medium text-stone-500 bg-stone-100/60">
                          Chất liệu
                        </td>
                        <td className="px-4 py-2.5 text-stone-800">
                          {product.specs.material}
                        </td>
                      </tr>
                      <tr className="border-b border-stone-200/80">
                        <td className="px-4 py-2.5 font-medium text-stone-500 bg-stone-100/60">
                          Kích thước
                        </td>
                        <td className="px-4 py-2.5 text-stone-800">
                          {product.specs.dimensions}
                        </td>
                      </tr>
                      <tr className="border-b border-stone-200/80">
                        <td className="px-4 py-2.5 font-medium text-stone-500 bg-stone-100/60">
                          Trọng lượng
                        </td>
                        <td className="px-4 py-2.5 text-stone-800">
                          {product.specs.weight}
                        </td>
                      </tr>
                      <tr className="border-b border-stone-200/80">
                        <td className="px-4 py-2.5 font-medium text-stone-500 bg-stone-100/60">
                          Bảo hành
                        </td>
                        <td className="px-4 py-2.5 text-emerald-800 font-semibold">
                          {product.specs.warranty}
                        </td>
                      </tr>
                      <tr>
                        <td className="px-4 py-2.5 font-medium text-stone-500 bg-stone-100/60">
                          Mã sản phẩm
                        </td>
                        <td className="px-4 py-2.5 text-stone-800">
                          {product.specs.model || product.id}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              )}

              {activeTab === 'reviews' && (
                <div className="space-y-4">
                  {product.reviews.map((rev) => (
                    <div
                      key={rev.id}
                      className="p-3.5 bg-stone-50 rounded-2xl border border-stone-200/80 space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-emerald-800 text-white font-bold text-xs flex items-center justify-center">
                            {rev.userName.charAt(0)}
                          </div>
                          <div>
                            <div className="flex items-center gap-1.5">
                              <span className="font-bold text-xs text-stone-800">
                                {rev.userName}
                              </span>
                              {rev.verified && (
                                <span className="text-[10px] bg-emerald-100 text-emerald-800 px-1.5 py-0.2 rounded font-medium">
                                  Đã mua hàng
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-1">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`w-3 h-3 ${
                                    i < rev.rating
                                      ? 'fill-amber-400 text-amber-400'
                                      : 'text-stone-300'
                                  }`}
                                />
                              ))}
                              <span className="text-[10px] text-stone-400 ml-1">
                                {rev.date}
                              </span>
                            </div>
                          </div>
                        </div>
                        {rev.variantSelected && (
                          <span className="text-[11px] text-stone-500 bg-white px-2 py-0.5 rounded border border-stone-200">
                            {rev.variantSelected}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-stone-700 leading-relaxed pl-10">
                        {rev.comment}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Sticky Action Bar */}
        <div className="sticky bottom-0 bg-white border-t border-stone-200 px-4 py-3 flex items-center gap-3">
          <button
            onClick={() => {
              onAddToCart(product, selectedVariant, quantity);
            }}
            id="btn-add-to-cart-modal"
            className="flex-1 py-3 px-4 rounded-2xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-900 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 active:scale-98 transition-all"
          >
            <ShoppingBag className="w-4 h-4 text-emerald-800" />
            <span>Thêm Vào Giỏ</span>
          </button>

          <button
            onClick={() => {
              onBuyNow(product, selectedVariant, quantity);
            }}
            id="btn-buy-now-modal"
            className="flex-1 py-3 px-4 rounded-2xl bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-900/20 active:scale-98 transition-all"
          >
            <Zap className="w-4 h-4 fill-white" />
            <span>Mua Ngay ({formatCurrencyVND(currentPrice * quantity)})</span>
          </button>
        </div>
      </div>
    </div>
  );
};
