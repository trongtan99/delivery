import React from 'react';
import { Product } from '../types';
import { formatCurrencyVND } from '../utils/formatters';
import { Star, ShoppingBag, CheckCircle, Flame } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
  onAddToCart: (product: Product, e: React.MouseEvent) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onSelect, onAddToCart }) => {
  return (
    <div
      id={`product-card-${product.id}`}
      onClick={() => onSelect(product)}
      className="group relative flex flex-col justify-between bg-white rounded-2xl border border-stone-200/80 hover:border-emerald-500/50 hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer"
    >
      {/* Badges */}
      <div className="absolute top-2.5 left-2.5 z-10 flex flex-col gap-1 items-start">
        {product.discountPercent > 0 && (
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold bg-rose-500 text-white shadow-sm">
            -{product.discountPercent}%
          </span>
        )}
        {product.isBestSeller && (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-amber-500 text-white shadow-sm">
            <Flame className="w-3 h-3" /> Bán chạy
          </span>
        )}
        {product.isFlashSale && !product.isBestSeller && (
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-indigo-600 text-white shadow-sm">
            Flash Sale
          </span>
        )}
      </div>

      {/* Image Container */}
      <div className="relative w-full pt-[95%] bg-stone-100 overflow-hidden">
        <img
          src={product.thumbnail}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Product Content */}
      <div className="p-3.5 flex flex-col flex-1 justify-between">
        <div>
          {/* Category & Rating */}
          <div className="flex items-center justify-between text-xs text-stone-500 mb-1.5">
            <span className="font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md truncate max-w-[130px]">
              {product.categoryName}
            </span>
            <div className="flex items-center gap-1">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span className="font-bold text-stone-800">{product.rating}</span>
              <span className="text-stone-400">({product.soldCount})</span>
            </div>
          </div>

          {/* Title */}
          <h3 className="font-semibold text-stone-900 text-sm line-clamp-2 leading-snug group-hover:text-emerald-700 transition-colors mb-2">
            {product.name}
          </h3>

          {/* Short description preview */}
          <p className="text-xs text-stone-500 line-clamp-1 mb-3">
            {product.shortDescription}
          </p>
        </div>

        {/* Pricing & Add to Cart */}
        <div className="pt-2 border-t border-stone-100 flex items-center justify-between mt-auto">
          <div>
            <div className="text-emerald-800 font-extrabold text-base tracking-tight">
              {formatCurrencyVND(product.price)}
            </div>
            {product.originalPrice > product.price && (
              <div className="text-xs text-stone-400 line-through">
                {formatCurrencyVND(product.originalPrice)}
              </div>
            )}
          </div>

          <button
            id={`btn-add-cart-${product.id}`}
            onClick={(e) => onAddToCart(product, e)}
            title="Thêm vào giỏ hàng"
            className="w-9 h-9 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white flex items-center justify-center shadow-md active:scale-95 transition-all hover:scale-105"
          >
            <ShoppingBag className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
