import React, { useState } from 'react';
import { CartItem, Order, PaymentMethod, ShippingAddress, Voucher } from '../types';
import { formatCurrencyVND, generateOrderCode, getVietQRUrl } from '../utils/formatters';
import { PINEWOODS_CONTACT, VIETNAMESE_PROVINCES } from '../data/products';
import {
  X,
  MapPin,
  CreditCard,
  Truck,
  CheckCircle2,
  QrCode,
  Smartphone,
  ShieldCheck,
  Building2,
  Copy,
  Check,
  Sparkles,
  Info
} from 'lucide-react';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  appliedVoucher: Voucher | null;
  onOrderCreated: (order: Order) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  items,
  appliedVoucher,
  onOrderCreated,
}) => {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [province, setProvince] = useState(VIETNAMESE_PROVINCES[0]);
  const [district, setDistrict] = useState('');
  const [ward, setWard] = useState('');
  const [streetAddress, setStreetAddress] = useState('');
  const [note, setNote] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cod');
  const [shippingMethod, setShippingMethod] = useState<'standard' | 'express'>('standard');
  const [copiedBank, setCopiedBank] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  if (!isOpen || items.length === 0) return null;

  const subtotal = items.reduce((acc, item) => {
    const itemPrice = item.product.price + (item.selectedVariant?.priceModifier || 0);
    return acc + itemPrice * item.quantity;
  }, 0);

  // Discount
  let discountAmount = 0;
  if (appliedVoucher && subtotal >= appliedVoucher.minOrder) {
    if (appliedVoucher.discountType === 'percent') {
      const calculated = (subtotal * appliedVoucher.value) / 100;
      discountAmount = appliedVoucher.maxDiscount
        ? Math.min(calculated, appliedVoucher.maxDiscount)
        : calculated;
    } else {
      discountAmount = appliedVoucher.value;
    }
  }

  // Shipping
  const baseShippingFee = subtotal >= 250000 ? 0 : 30000;
  const shippingFee = shippingMethod === 'express' ? baseShippingFee + 25000 : baseShippingFee;
  const totalAmount = Math.max(0, subtotal - discountAmount + shippingFee);

  // Auto-fill test demo data
  const handleQuickFill = () => {
    setFullName('Nguyễn Tuấn Anh');
    setPhone('0987654321');
    setEmail('tuananh.nguyen@gmail.com');
    setProvince('Thành phố Hà Nội');
    setDistrict('Quận Cầu Giấy');
    setWard('Phường Dịch Vọng Hậu');
    setStreetAddress('Số 25 Phố Duy Tân');
    setNote('Gọi trước khi giao hàng giúp mình');
    setErrors({});
  };

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!fullName.trim()) newErrors.fullName = 'Vui lòng nhập họ và tên';
    if (!phone.trim() || !/(84|0[3|5|7|8|9])+([0-9]{8})\b/.test(phone)) {
      newErrors.phone = 'Vui lòng nhập số điện thoại hợp lệ (10 số)';
    }
    if (!streetAddress.trim()) newErrors.streetAddress = 'Vui lòng nhập địa chỉ cụ thể';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const orderCode = generateOrderCode();
    const now = new Date();
    const formattedDate = `${now.getHours().toString().padStart(2, '0')}:${now
      .getMinutes()
      .toString()
      .padStart(2, '0')} - ${now.getDate().toString().padStart(2, '0')}/${(
      now.getMonth() + 1
    )
      .toString()
      .padStart(2, '0')}/${now.getFullYear()}`;

    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      orderCode,
      createdAt: formattedDate,
      customer: {
        fullName,
        phone,
        email,
        province,
        district: district || 'Trung tâm',
        ward: ward || 'Phường 1',
        streetAddress,
        note,
      },
      items: items.map((item) => ({
        productId: item.product.id,
        productName: item.product.name,
        thumbnail: item.selectedVariant?.image || item.product.thumbnail,
        price: item.product.price + (item.selectedVariant?.priceModifier || 0),
        quantity: item.quantity,
        variantName: item.selectedVariant?.name,
      })),
      subtotal,
      shippingFee,
      discountAmount,
      voucherCode: appliedVoucher?.code,
      totalAmount,
      paymentMethod,
      paymentStatus: paymentMethod === 'vietqr' ? 'pending' : 'pending',
      orderStatus: 'pending',
      estimatedDelivery: '1 - 2 ngày tới',
      timeline: [
        {
          status: 'pending',
          title: 'Đã nhận đơn hàng',
          time: formattedDate,
          completed: true,
          description: `Đơn hàng ${orderCode} đã được ghi nhận trên hệ thống PineWoods.`,
        },
        {
          status: 'confirmed',
          title: 'Xác nhận thông tin & Chuẩn bị',
          time: 'Đang xử lý',
          completed: false,
          description: 'Nhân viên PineWoods xác nhận đơn và điều phối kho.',
        },
        {
          status: 'packing',
          title: 'Đóng gói sản phẩm',
          time: 'Dự kiến hôm nay',
          completed: false,
          description: 'Kiểm tra chất lượng và dán tem niêm phong.',
        },
        {
          status: 'shipping',
          title: 'Bàn giao đơn vị vận chuyển',
          time: '1-2 ngày tới',
          completed: false,
          description: 'Giao hàng tận nơi với chính sách đồng kiểm.',
        },
        {
          status: 'delivered',
          title: 'Giao hàng thành công',
          time: 'Dự kiến',
          completed: false,
          description: 'Khách hàng nhận hàng và kiểm tra hài lòng.',
        },
      ],
    };

    onOrderCreated(newOrder);
  };

  const handleCopy = (text: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedBank(true);
    setTimeout(() => setCopiedBank(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-2 sm:p-4 overflow-y-auto animate-fadeIn">
      <div
        id="checkout-modal-card"
        className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl max-h-[92vh] flex flex-col overflow-hidden animate-slideUp"
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-stone-200 flex items-center justify-between bg-stone-50/80">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-800" />
            <h2 className="font-bold text-base text-stone-900">
              Đặt Hàng Trực Tuyến - Pine Woods
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleQuickFill}
              className="text-[11px] font-semibold text-emerald-800 bg-emerald-100/70 hover:bg-emerald-200 px-2.5 py-1 rounded-full flex items-center gap-1 transition-colors"
              title="Điền tự động thông tin mẫu để thử nghiệm nhanh"
            >
              <Sparkles className="w-3 h-3" /> Điền nhanh
            </button>
            <button
              onClick={onClose}
              id="btn-close-checkout"
              className="p-1.5 rounded-full text-stone-500 hover:bg-stone-200 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Form */}
        <form onSubmit={handleSubmitOrder} className="overflow-y-auto flex-1 p-4 sm:p-6 space-y-6">
          {/* Section 1: Thông tin người nhận */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-stone-800 uppercase tracking-wider">
              <MapPin className="w-4 h-4 text-emerald-700" />
              <span>1. Thông tin giao hàng</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1">
                  Họ và tên người nhận <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="Ví dụ: Nguyễn Văn A"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className={`w-full px-3 py-2 text-xs border rounded-xl focus:outline-none focus:ring-1 focus:ring-emerald-700 ${
                    errors.fullName ? 'border-rose-500 bg-rose-50/30' : 'border-stone-300'
                  }`}
                />
                {errors.fullName && (
                  <span className="text-[10px] text-rose-500">{errors.fullName}</span>
                )}
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1">
                  Số điện thoại nhận hàng <span className="text-rose-500">*</span>
                </label>
                <input
                  type="tel"
                  placeholder="0968..."
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className={`w-full px-3 py-2 text-xs border rounded-xl focus:outline-none focus:ring-1 focus:ring-emerald-700 ${
                    errors.phone ? 'border-rose-500 bg-rose-50/30' : 'border-stone-300'
                  }`}
                />
                {errors.phone && (
                  <span className="text-[10px] text-rose-500">{errors.phone}</span>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1">
                  Tỉnh / Thành phố <span className="text-rose-500">*</span>
                </label>
                <select
                  value={province}
                  onChange={(e) => setProvince(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-stone-300 rounded-xl focus:outline-none bg-white font-medium"
                >
                  {VIETNAMESE_PROVINCES.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1">
                  Quận / Huyện
                </label>
                <input
                  type="text"
                  placeholder="Ví dụ: Quận Cầu Giấy"
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-stone-300 rounded-xl focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1">
                  Phường / Xã
                </label>
                <input
                  type="text"
                  placeholder="Ví dụ: Dịch Vọng Hậu"
                  value={ward}
                  onChange={(e) => setWard(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-stone-300 rounded-xl focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-700 mb-1">
                Địa chỉ cụ thể (Số nhà, tên đường, tòa nhà) <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                placeholder="Số nhà, ngõ/ngách, tên tòa nhà chung cư..."
                value={streetAddress}
                onChange={(e) => setStreetAddress(e.target.value)}
                className={`w-full px-3 py-2 text-xs border rounded-xl focus:outline-none focus:ring-1 focus:ring-emerald-700 ${
                  errors.streetAddress ? 'border-rose-500 bg-rose-50/30' : 'border-stone-300'
                }`}
              />
              {errors.streetAddress && (
                <span className="text-[10px] text-rose-500">{errors.streetAddress}</span>
              )}
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-700 mb-1">
                Ghi chú giao hàng (Tùy chọn)
              </label>
              <input
                type="text"
                placeholder="Giao giờ hành chính, gọi trước khi tới..."
                value={note}
                onChange={(e) => setNote(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-stone-300 rounded-xl focus:outline-none"
              />
            </div>
          </div>

          {/* Section 2: Vận chuyển */}
          <div className="space-y-3 pt-3 border-t border-stone-200">
            <div className="flex items-center gap-2 text-xs font-bold text-stone-800 uppercase tracking-wider">
              <Truck className="w-4 h-4 text-emerald-700" />
              <span>2. Hình thức vận chuyển</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label
                onClick={() => setShippingMethod('standard')}
                className={`p-3 rounded-2xl border cursor-pointer flex items-start gap-3 transition-all ${
                  shippingMethod === 'standard'
                    ? 'border-emerald-800 bg-emerald-50/50 shadow-xs'
                    : 'border-stone-200 hover:border-stone-300 bg-white'
                }`}
              >
                <input
                  type="radio"
                  name="shipping"
                  checked={shippingMethod === 'standard'}
                  onChange={() => setShippingMethod('standard')}
                  className="mt-1 text-emerald-700"
                />
                <div className="text-xs">
                  <div className="font-bold text-stone-900 flex items-center justify-between">
                    <span>Giao hàng tiêu chuẩn (1-2 ngày)</span>
                    <span className="text-emerald-800 font-extrabold ml-2">
                      {baseShippingFee === 0 ? 'MIỄN PHÍ' : formatCurrencyVND(baseShippingFee)}
                    </span>
                  </div>
                  <p className="text-stone-500 text-[11px] mt-0.5">
                    Được đồng kiểm và kiểm tra hàng trước khi nhận
                  </p>
                </div>
              </label>

              <label
                onClick={() => setShippingMethod('express')}
                className={`p-3 rounded-2xl border cursor-pointer flex items-start gap-3 transition-all ${
                  shippingMethod === 'express'
                    ? 'border-emerald-800 bg-emerald-50/50 shadow-xs'
                    : 'border-stone-200 hover:border-stone-300 bg-white'
                }`}
              >
                <input
                  type="radio"
                  name="shipping"
                  checked={shippingMethod === 'express'}
                  onChange={() => setShippingMethod('express')}
                  className="mt-1 text-emerald-700"
                />
                <div className="text-xs">
                  <div className="font-bold text-stone-900 flex items-center justify-between">
                    <span>Giao hỏa tốc trong ngày</span>
                    <span className="text-emerald-800 font-extrabold ml-2">
                      {formatCurrencyVND(baseShippingFee + 25000)}
                    </span>
                  </div>
                  <p className="text-stone-500 text-[11px] mt-0.5">
                    Áp dụng nội thành Hà Nội & TP. Hồ Chí Minh
                  </p>
                </div>
              </label>
            </div>
          </div>

          {/* Section 3: Phương thức thanh toán */}
          <div className="space-y-3 pt-3 border-t border-stone-200">
            <div className="flex items-center gap-2 text-xs font-bold text-stone-800 uppercase tracking-wider">
              <CreditCard className="w-4 h-4 text-emerald-700" />
              <span>3. Phương thức thanh toán</span>
            </div>

            <div className="space-y-2.5">
              {/* Option 1: COD */}
              <label
                onClick={() => setPaymentMethod('cod')}
                className={`p-3.5 rounded-2xl border cursor-pointer flex items-start gap-3 transition-all ${
                  paymentMethod === 'cod'
                    ? 'border-emerald-800 bg-emerald-50/50 shadow-xs ring-1 ring-emerald-800'
                    : 'border-stone-200 hover:border-stone-300 bg-white'
                }`}
              >
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === 'cod'}
                  onChange={() => setPaymentMethod('cod')}
                  className="mt-0.5 text-emerald-700"
                />
                <div className="flex-1 text-xs">
                  <div className="font-bold text-stone-900 flex items-center gap-2">
                    <span>Thanh toán khi nhận hàng (COD)</span>
                    <span className="bg-emerald-100 text-emerald-800 text-[10px] px-2 py-0.2 rounded-full font-semibold">
                      Khuyên Dùng
                    </span>
                  </div>
                  <p className="text-stone-500 text-[11px] mt-0.5">
                    Kiểm tra hàng thoải mái, đúng sản phẩm PineWoods mới thanh toán tiền mặt cho shipper.
                  </p>
                </div>
              </label>

              {/* Option 2: VietQR MBBank */}
              <label
                onClick={() => setPaymentMethod('vietqr')}
                className={`p-3.5 rounded-2xl border cursor-pointer flex flex-col gap-2 transition-all ${
                  paymentMethod === 'vietqr'
                    ? 'border-emerald-800 bg-emerald-50/40 shadow-xs ring-1 ring-emerald-800'
                    : 'border-stone-200 hover:border-stone-300 bg-white'
                }`}
              >
                <div className="flex items-start gap-3">
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === 'vietqr'}
                    onChange={() => setPaymentMethod('vietqr')}
                    className="mt-0.5 text-emerald-700"
                  />
                  <div className="flex-1 text-xs">
                    <div className="font-bold text-stone-900 flex items-center gap-2">
                      <QrCode className="w-4 h-4 text-indigo-700" />
                      <span>Chuyển khoản VietQR MBBank (Quét mã Napas 24/7)</span>
                    </div>
                    <p className="text-stone-500 text-[11px] mt-0.5">
                      Tự động tạo mã QR chính xác số tiền {formatCurrencyVND(totalAmount)}, quét bằng app mọi ngân hàng.
                    </p>
                  </div>
                </div>

                {paymentMethod === 'vietqr' && (
                  <div className="mt-2 p-3 bg-white rounded-xl border border-indigo-200 text-xs space-y-2">
                    <div className="flex items-center justify-between text-indigo-950 font-semibold text-[11px]">
                      <span>Ngân hàng Quân Đội (MBBank)</span>
                      <span className="text-emerald-700 font-bold">CONG TY TNHH PINEWOODS</span>
                    </div>
                    <div className="flex items-center justify-between bg-stone-50 p-2 rounded-lg border border-stone-200">
                      <div>
                        <div className="text-[10px] text-stone-500">Số tài khoản MBBank:</div>
                        <div className="font-mono font-black text-sm text-stone-900">
                          {PINEWOODS_CONTACT.bankInfo.accountNumber}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopy(PINEWOODS_CONTACT.bankInfo.accountNumber)}
                        className="px-2.5 py-1 text-[11px] bg-stone-200 hover:bg-stone-300 rounded font-semibold flex items-center gap-1"
                      >
                        {copiedBank ? <Check className="w-3 h-3 text-emerald-700" /> : <Copy className="w-3 h-3" />}
                        <span>{copiedBank ? 'Đã chép' : 'Sao chép'}</span>
                      </button>
                    </div>
                  </div>
                )}
              </label>

              {/* Option 3: MoMo */}
              <label
                onClick={() => setPaymentMethod('momo')}
                className={`p-3.5 rounded-2xl border cursor-pointer flex items-start gap-3 transition-all ${
                  paymentMethod === 'momo'
                    ? 'border-pink-600 bg-pink-50/40 shadow-xs ring-1 ring-pink-600'
                    : 'border-stone-200 hover:border-stone-300 bg-white'
                }`}
              >
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === 'momo'}
                  onChange={() => setPaymentMethod('momo')}
                  className="mt-0.5 text-pink-600"
                />
                <div className="flex-1 text-xs">
                  <div className="font-bold text-stone-900 flex items-center gap-2">
                    <Smartphone className="w-4 h-4 text-pink-600" />
                    <span>Ví điện tử MoMo</span>
                  </div>
                  <p className="text-stone-500 text-[11px] mt-0.5">
                    Thanh toán nhanh qua ví MoMo số 0968783188 (PINEWOODS VIETNAM).
                  </p>
                </div>
              </label>
            </div>
          </div>

          {/* Section 4: Tóm tắt đơn hàng */}
          <div className="bg-stone-50 rounded-2xl p-4 border border-stone-200/80 space-y-2 text-xs">
            <div className="font-bold text-stone-800 pb-1 border-b border-stone-200 flex justify-between items-center">
              <span>Đơn hàng của bạn ({items.length} sản phẩm)</span>
              <span className="text-stone-500 text-[11px] font-normal">
                {items.reduce((s, i) => s + i.quantity, 0)} kiện
              </span>
            </div>

            <div className="max-h-36 overflow-y-auto space-y-2 py-1">
              {items.map((it) => (
                <div key={it.id} className="flex justify-between items-center text-stone-700">
                  <div className="flex items-center gap-2 truncate max-w-[280px]">
                    <span className="w-4 text-center font-bold text-stone-400">
                      {it.quantity}x
                    </span>
                    <span className="truncate font-medium">{it.product.name}</span>
                    {it.selectedVariant && (
                      <span className="text-[10px] text-stone-400">
                        ({it.selectedVariant.name})
                      </span>
                    )}
                  </div>
                  <span className="font-semibold text-stone-900 shrink-0">
                    {formatCurrencyVND(
                      (it.product.price + (it.selectedVariant?.priceModifier || 0)) * it.quantity
                    )}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-2 border-t border-stone-200 space-y-1">
              <div className="flex justify-between text-stone-600">
                <span>Tạm tính:</span>
                <span>{formatCurrencyVND(subtotal)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-700 font-semibold">
                  <span>Giảm giá ({appliedVoucher?.code}):</span>
                  <span>-{formatCurrencyVND(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between text-stone-600">
                <span>Phí vận chuyển:</span>
                <span>
                  {shippingFee === 0 ? (
                    <span className="text-emerald-700 font-bold">MIỄN PHÍ</span>
                  ) : (
                    formatCurrencyVND(shippingFee)
                  )}
                </span>
              </div>
              <div className="flex justify-between text-sm font-black text-stone-900 pt-1 border-t border-stone-200">
                <span>Tổng thanh toán:</span>
                <span className="text-emerald-900 text-base">
                  {formatCurrencyVND(totalAmount)}
                </span>
              </div>
            </div>
          </div>

          {/* Sticky footer with submit button */}
          <div className="pt-2">
            <button
              type="submit"
              id="btn-confirm-order"
              className="w-full py-3.5 px-4 rounded-2xl bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-xl shadow-emerald-900/20 active:scale-98 transition-all cursor-pointer"
            >
              <CheckCircle2 className="w-5 h-5" />
              <span>Xác Nhận Đặt Hàng ({formatCurrencyVND(totalAmount)})</span>
            </button>
            <p className="text-center text-[11px] text-stone-500 mt-2">
              Bằng việc đặt hàng, bạn đồng ý với chính sách đổi trả 15 ngày & đồng kiểm của PineWoods Vietnam.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};
