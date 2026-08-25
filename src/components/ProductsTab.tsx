import React, { useState, useMemo } from 'react';
import { Product } from '../types';
import { CATEGORIES } from '../data/products';
import { ProductCard } from './ProductCard';
import {
  Search,
  SlidersHorizontal,
  X,
  Sparkles,
  ArrowUpDown,
  Filter,
  Check,
  Flame,
  Grid,
  List
} from 'lucide-react';
import { formatCurrencyVND } from '../utils/formatters';

interface ProductsTabProps {
  products: Product[];
  selectedCategory: string;
  onSelectCategory: (catId: string) => void;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product, e: React.MouseEvent) => void;
}

export const ProductsTab: React.FC<ProductsTabProps> = ({
  products,
  selectedCategory,
  onSelectCategory,
  onSelectProduct,
  onAddToCart,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'popular' | 'best_seller' | 'price_asc' | 'price_desc' | 'discount'>('popular');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [flashSaleOnly, setFlashSaleOnly] = useState(false);
  const [priceMax, setPriceMax] = useState<number>(800000);
  const [isFilterExpanded, setIsFilterExpanded] = useState(false);

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      // Category filter
      if (selectedCategory !== 'all' && p.category !== selectedCategory) {
        return false;
      }
      // Search filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchesName = p.name.toLowerCase().includes(q);
        const matchesDesc = p.shortDescription.toLowerCase().includes(q);
        const matchesCat = p.categoryName.toLowerCase().includes(q);
        if (!matchesName && !matchesDesc && !matchesCat) return false;
      }
      // In stock
      if (inStockOnly && !p.inStock) return false;
      // Flash sale
      if (flashSaleOnly && !p.isFlashSale) return false;
      // Price
      if (p.price > priceMax) return false;

      return true;
    }).sort((a, b) => {
      if (sortBy === 'popular') return b.reviewCount - a.reviewCount;
      if (sortBy === 'best_seller') return b.soldCount - a.soldCount;
      if (sortBy === 'price_asc') return a.price - b.price;
      if (sortBy === 'price_desc') return b.price - a.price;
      if (sortBy === 'discount') return b.discountPercent - a.discountPercent;
      return 0;
    });
  }, [products, selectedCategory, searchQuery, inStockOnly, flashSaleOnly, priceMax, sortBy]);

  return (
    <div className="space-y-4 pb-12 animate-fadeIn">
      {/* Search and Filter Bar */}
      <div className="space-y-3">
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
            <input
              type="text"
              placeholder="Tìm kiếm rổ đa năng, máy sữa hạt, khay trứng..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-9 py-2.5 bg-white border border-stone-300 rounded-2xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700/20 focus:border-emerald-700 shadow-xs"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 p-1"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <button
            onClick={() => setIsFilterExpanded(!isFilterExpanded)}
            className={`px-3.5 py-2.5 rounded-2xl border flex items-center gap-1.5 text-xs font-bold transition-colors ${
              isFilterExpanded || inStockOnly || flashSaleOnly || priceMax < 800000
                ? 'bg-emerald-800 text-white border-emerald-800 shadow-sm'
                : 'bg-white text-stone-700 border-stone-300 hover:bg-stone-50'
            }`}
            title="Lọc nâng cao"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span className="hidden sm:inline">Bộ lọc</span>
          </button>
        </div>

        {/* Categories Chips Carousel */}
        <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                selectedCategory === cat.id
                  ? 'bg-emerald-800 text-white shadow-md'
                  : 'bg-white text-stone-700 border border-stone-200 hover:border-stone-400'
              }`}
            >
              <span>{cat.name}</span>
              <span
                className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                  selectedCategory === cat.id
                    ? 'bg-emerald-900 text-emerald-200'
                    : 'bg-stone-100 text-stone-500'
                }`}
              >
                {cat.count}
              </span>
            </button>
          ))}
        </div>

        {/* Expandable Advanced Filter Panel */}
        {isFilterExpanded && (
          <div className="bg-white p-4 rounded-3xl border border-stone-200/90 shadow-sm space-y-4 animate-slideDown">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-stone-800 uppercase tracking-wider">
                Tùy chọn lọc nâng cao
              </span>
              <button
                onClick={() => {
                  setInStockOnly(false);
                  setFlashSaleOnly(false);
                  setPriceMax(800000);
                  setSortBy('popular');
                }}
                className="text-[11px] text-emerald-800 font-semibold hover:underline"
              >
                Đặt lại
              </button>
            </div>

            {/* Quick toggles */}
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setFlashSaleOnly(!flashSaleOnly)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 border transition-colors ${
                  flashSaleOnly
                    ? 'bg-rose-50 border-rose-300 text-rose-700'
                    : 'bg-stone-50 border-stone-200 text-stone-600'
                }`}
              >
                <Flame className="w-3.5 h-3.5 text-rose-500" />
                <span>Đang Flash Sale</span>
              </button>

              <button
                onClick={() => setInStockOnly(!inStockOnly)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 border transition-colors ${
                  inStockOnly
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                    : 'bg-stone-50 border-stone-200 text-stone-600'
                }`}
              >
                <Check className="w-3.5 h-3.5 text-emerald-700" />
                <span>Còn hàng sẵn</span>
              </button>
            </div>

            {/* Max Price Slider */}
            <div>
              <div className="flex justify-between text-xs font-medium text-stone-700 mb-1">
                <span>Mức giá tối đa:</span>
                <span className="font-bold text-emerald-800">
                  {formatCurrencyVND(priceMax)}
                </span>
              </div>
              <input
                type="range"
                min="100000"
                max="800000"
                step="20000"
                value={priceMax}
                onChange={(e) => setPriceMax(Number(e.target.value))}
                className="w-full accent-emerald-800 h-1.5 bg-stone-200 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-stone-400 mt-1">
                <span>100.000đ</span>
                <span>800.000đ</span>
              </div>
            </div>
          </div>
        )}

        {/* Sort and Count Summary Bar */}
        <div className="flex items-center justify-between text-xs text-stone-600 pt-1">
          <div>
            Tìm thấy <span className="font-bold text-stone-900">{filteredProducts.length}</span> sản phẩm
          </div>

          <div className="flex items-center gap-1.5">
            <span className="text-stone-400 hidden sm:inline">Sắp xếp:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="px-2.5 py-1.5 bg-white border border-stone-300 rounded-xl text-xs font-semibold text-stone-800 focus:outline-none"
            >
              <option value="popular">Phổ biến nhất</option>
              <option value="best_seller">Bán chạy nhất</option>
              <option value="discount">Giảm giá nhiều nhất</option>
              <option value="price_asc">Giá tăng dần</option>
              <option value="price_desc">Giá giảm dần</option>
            </select>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      {filteredProducts.length === 0 ? (
        <div className="py-16 text-center bg-white rounded-3xl border border-stone-200/80 p-8 space-y-3">
          <div className="w-16 h-16 rounded-full bg-stone-100 text-stone-400 flex items-center justify-center mx-auto">
            <Search className="w-8 h-8" />
          </div>
          <h3 className="font-bold text-stone-800 text-sm">
            Không tìm thấy sản phẩm phù hợp
          </h3>
          <p className="text-xs text-stone-500 max-w-xs mx-auto">
            Vui lòng thử tìm với từ khóa khác hoặc điều chỉnh lại bộ lọc giá.
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              onSelectCategory('all');
              setPriceMax(800000);
            }}
            className="px-4 py-2 bg-emerald-800 text-white rounded-xl text-xs font-bold shadow-xs hover:bg-emerald-900 transition-colors"
          >
            Xem tất cả sản phẩm
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelect={onSelectProduct}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      )}
    </div>
  );
};
