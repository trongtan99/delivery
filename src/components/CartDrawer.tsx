import React, { useState } from 'react';
import { CartItem, Voucher } from '../types';
import { formatCurrencyVND } from '../utils/formatters';
import { VOUCHERS } from '../data/products';
import {
  X,
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  Ticket,
  ArrowRight,
  Truck,
  Check,
  ShieldCheck
} from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (itemId: string, newQuantity: number) => void;
  onRemoveItem: (itemId: string) => void;
  appliedVoucher: Voucher | null;
  onApplyVoucher: (voucher: Voucher | null) => void;
  onProceedToCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  appliedVoucher,
  onApplyVoucher,
  onProceedToCheckout,
}) => {
  const [voucherInput, setVoucherInput] = useState('');
  const [voucherError, setVoucherError] = useState('');

  if (!isOpen) return null;

  const subtotal = items.reduce((acc, item) => {
    const itemPrice = item.product.price + (item.selectedVariant?.priceModifier || 0);
    return acc + itemPrice * item.quantity;
  }, 0);

  // Free shipping threshold: 250,000đ
  const freeShippingThreshold = 250000;
  const freeShippingProgress = Math.min(100, (subtotal / freeShippingThreshold) * 100);
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);

  // Calculate discount
  let discountAmount = 0;
  if (appliedVoucher) {
    if (subtotal >= appliedVoucher.minOrder) {
      if (appliedVoucher.discountType === 'percent') {
        const calculated = (subtotal * appliedVoucher.value) / 100;
        discountAmount = appliedVoucher.maxDiscount
          ? Math.min(calculated, appliedVoucher.maxDiscount)
          : calculated;
      } else {
        discountAmount = appliedVoucher.value;
      }
    }
  }

  const shippingFee = subtotal >= freeShippingThreshold ? 0 : 30000;
  const finalTotal = Math.max(0, subtotal - discountAmount + shippingFee);

  const handleApplyVoucherCode = (codeToApply?: string) => {
    const code = (codeToApply || voucherInput).trim().toUpperCase();
    const found = VOUCHERS.find((v) => v.code === code);
    if (!found) {
      setVoucherError('Mã ưu đãi không hợp lệ');
      return;
    }
    if (subtotal < found.minOrder) {
      setVoucherError(`Đơn hàng cần tối thiểu ${formatCurrencyVND(found.minOrder)} để áp dụng`);
      return;
    }
    setVoucherError('');
    onApplyVoucher(found);
    setVoucherInput('');
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs animate-fadeIn">
      <div
        id="cart-drawer-panel"
        className="w-full max-w-md bg-white h-full flex flex-col shadow-2xl animate-slideLeft overflow-hidden"
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-stone-200 flex items-center justify-between bg-stone-50">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-emerald-800" />
            <h2 className="font-bold text-base text-stone-900">
              Giỏ Hàng ({items.reduce((sum, item) => sum + item.quantity, 0)})
            </h2>
          </div>
          <button
            onClick={onClose}
            id="btn-close-cart"
            className="p-1.5 rounded-full text-stone-500 hover:bg-stone-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free shipping banner */}
        <div className="bg-emerald-50 px-5 py-2.5 border-b border-emerald-100">
          <div className="flex items-center justify-between text-xs text-emerald-900 font-medium mb-1.5">
            <div className="flex items-center gap-1.5">
              <Truck className="w-3.5 h-3.5 text-emerald-700" />
              <span>
                {remainingForFreeShipping === 0
                  ? 'Bạn đã được Miễn Phí Vận Chuyển!'
                  : `Mua thêm ${formatCurrencyVND(remainingForFreeShipping)} để FREESHIP`}
              </span>
            </div>
            <span className="font-bold">{Math.round(freeShippingProgress)}%</span>
          </div>
          <div className="w-full h-1.5 bg-emerald-200/70 rounded-full overflow-hidden">
            <div
              className="h-full bg-emerald-600 rounded-full transition-all duration-500"
              style={{ width: `${freeShippingProgress}%` }}
            />
          </div>
        </div>

        {/* Content */}
        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
            <div className="w-20 h-20 rounded-full bg-stone-100 flex items-center justify-center text-stone-400 mb-4">
              <ShoppingBag className="w-10 h-10" />
            </div>
            <h3 className="font-bold text-stone-800 text-base mb-1">
              Giỏ hàng của bạn đang trống
            </h3>
            <p className="text-xs text-stone-500 max-w-xs mb-6">
              Hãy khám phá các sản phẩm gia dụng và tiện ích nhà bếp thông minh của PineWoods ngay nhé!
            </p>
            <button
              onClick={onClose}
              className="px-6 py-2.5 rounded-xl bg-emerald-800 text-white text-xs font-bold shadow-md hover:bg-emerald-900 transition-colors"
            >
              Tiếp Tục Mua Sắm
            </button>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {/* Items list */}
            <div className="space-y-3">
              {items.map((item) => {
                const unitPrice =
                  item.product.price + (item.selectedVariant?.priceModifier || 0);
                return (
                  <div
                    key={item.id}
                    id={`cart-item-${item.id}`}
                    className="flex gap-3 bg-stone-50/70 p-3 rounded-2xl border border-stone-200/80"
                  >
                    <img
                      src={item.selectedVariant?.image || item.product.thumbnail}
                      alt={item.product.name}
                      referrerPolicy="no-referrer"
                      className="w-18 h-18 rounded-xl object-cover border border-stone-200 shrink-0 bg-white"
                    />

                    <div className="flex-1 flex flex-col justify-between min-w-0">
                      <div>
                        <div className="flex items-start justify-between gap-1">
                          <h4 className="text-xs font-bold text-stone-900 line-clamp-1 leading-snug">
                            {item.product.name}
                          </h4>
                          <button
                            onClick={() => onRemoveItem(item.id)}
                            className="text-stone-400 hover:text-rose-600 p-0.5"
                            title="Xóa khỏi giỏ"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {item.selectedVariant && (
                          <div className="text-[11px] text-stone-500 font-medium">
                            Phân loại: {item.selectedVariant.name}
                          </div>
                        )}
                      </div>

                      <div className="flex items-center justify-between mt-2">
                        <span className="font-extrabold text-xs text-emerald-800">
                          {formatCurrencyVND(unitPrice * item.quantity)}
                        </span>

                        <div className="flex items-center border border-stone-300 rounded-lg overflow-hidden bg-white">
                          <button
                            onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                            className="w-6 h-6 flex items-center justify-center text-stone-600 hover:bg-stone-100"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-7 text-center text-xs font-bold text-stone-800">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                            className="w-6 h-6 flex items-center justify-center text-stone-600 hover:bg-stone-100"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Voucher apply section */}
            <div className="pt-2">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-stone-700 flex items-center gap-1.5">
                  <Ticket className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Mã Giảm Giá PineWoods</span>
                </span>
                {appliedVoucher && (
                  <button
                    onClick={() => onApplyVoucher(null)}
                    className="text-[11px] text-rose-600 hover:underline"
                  >
                    Hủy áp dụng
                  </button>
                )}
              </div>

              {appliedVoucher ? (
                <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-300 flex items-center justify-between text-xs">
                  <div>
                    <span className="font-extrabold text-emerald-900">
                      {appliedVoucher.code}
                    </span>
                    <p className="text-[11px] text-emerald-700">
                      {appliedVoucher.title}
                    </p>
                  </div>
                  <span className="font-bold text-emerald-800">
                    -{formatCurrencyVND(discountAmount)}
                  </span>
                </div>
              ) : (
                <div className="space-y-2">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Nhập mã ưu đãi (vd: PINEWOODS10)"
                      value={voucherInput}
                      onChange={(e) => setVoucherInput(e.target.value)}
                      className="flex-1 px-3 py-2 text-xs border border-stone-300 rounded-xl uppercase font-semibold focus:outline-none focus:border-emerald-600"
                    />
                    <button
                      onClick={() => handleApplyVoucherCode()}
                      className="px-3.5 py-2 rounded-xl bg-stone-800 hover:bg-stone-900 text-white text-xs font-bold transition-colors"
                    >
                      Áp dụng
                    </button>
                  </div>
                  {voucherError && (
                    <p className="text-[11px] text-rose-600 font-medium">{voucherError}</p>
                  )}

                  {/* Available vouchers chips */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {VOUCHERS.map((v) => (
                      <button
                        key={v.code}
                        onClick={() => handleApplyVoucherCode(v.code)}
                        className="text-[10px] px-2 py-1 rounded-lg border border-dashed border-emerald-400 bg-emerald-50/50 text-emerald-800 font-bold hover:bg-emerald-100 transition-colors"
                      >
                        {v.code} ({v.title})
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Footer with Calculations */}
        {items.length > 0 && (
          <div className="p-4 bg-stone-50 border-t border-stone-200 space-y-3">
            <div className="space-y-1.5 text-xs text-stone-600">
              <div className="flex justify-between">
                <span>Tạm tính:</span>
                <span className="font-semibold text-stone-800">
                  {formatCurrencyVND(subtotal)}
                </span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>Giảm giá voucher:</span>
                  <span className="font-semibold">
                    -{formatCurrencyVND(discountAmount)}
                  </span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Phí vận chuyển:</span>
                <span className="font-semibold text-stone-800">
                  {shippingFee === 0 ? (
                    <span className="text-emerald-700 font-bold">MIỄN PHÍ</span>
                  ) : (
                    formatCurrencyVND(shippingFee)
                  )}
                </span>
              </div>
              <div className="flex justify-between text-sm font-extrabold text-stone-900 pt-2 border-t border-stone-200">
                <span>Tổng thanh toán:</span>
                <span className="text-base text-emerald-900 font-black">
                  {formatCurrencyVND(finalTotal)}
                </span>
              </div>
            </div>

            <button
              onClick={() => {
                onClose();
                onProceedToCheckout();
              }}
              id="btn-proceed-checkout"
              className="w-full py-3 px-4 rounded-2xl bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-900/20 active:scale-98 transition-all"
            >
              <span>Tiến Hành Đặt Hàng</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="flex items-center justify-center gap-1.5 text-[11px] text-stone-500">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
              <span>Được đồng kiểm hàng trước khi thanh toán</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
