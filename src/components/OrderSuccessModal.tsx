import React, { useEffect, useState } from 'react';
import { Order } from '../types';
import { formatCurrencyVND, getVietQRUrl } from '../utils/formatters';
import { PINEWOODS_CONTACT } from '../data/products';
import confetti from 'canvas-confetti';
import {
  CheckCircle2,
  Package,
  QrCode,
  Truck,
  Copy,
  Check,
  ArrowRight,
  PhoneCall,
  Calendar,
  MapPin,
  FileText
} from 'lucide-react';

interface OrderSuccessModalProps {
  order: Order;
  onClose: () => void;
  onViewOrderTracking: (orderId: string) => void;
}

export const OrderSuccessModal: React.FC<OrderSuccessModalProps> = ({
  order,
  onClose,
  onViewOrderTracking,
}) => {
  const [copiedBank, setCopiedBank] = useState(false);
  const [copiedMemo, setCopiedMemo] = useState(false);

  useEffect(() => {
    // Fire confetti celebration
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#047857', '#10b981', '#f59e0b', '#3b82f6'],
      });
    } catch {
      // ignore
    }
  }, []);

  const handleCopy = (text: string, type: 'bank' | 'memo') => {
    navigator.clipboard?.writeText(text);
    if (type === 'bank') {
      setCopiedBank(true);
      setTimeout(() => setCopiedBank(false), 2000);
    } else {
      setCopiedMemo(true);
      setTimeout(() => setCopiedMemo(false), 2000);
    }
  };

  const memoContent = `Thanh toan ${order.orderCode}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-3 sm:p-4 overflow-y-auto animate-fadeIn">
      <div
        id="order-success-card"
        className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl max-h-[92vh] flex flex-col overflow-hidden animate-scaleUp"
      >
        {/* Top Celebration Banner */}
        <div className="bg-gradient-to-br from-emerald-800 to-emerald-950 text-white p-6 text-center relative overflow-hidden">
          <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center mx-auto mb-3 text-white border-2 border-white/40 shadow-lg">
            <CheckCircle2 className="w-10 h-10 text-emerald-300" />
          </div>
          <h2 className="text-xl font-black tracking-tight">Đặt Hàng Thành Công!</h2>
          <p className="text-xs text-emerald-200 mt-1">
            Cảm ơn bạn đã tin tưởng mua sắm tại Pine Woods Vietnam
          </p>

          <div className="mt-3 inline-flex items-center gap-2 bg-emerald-900/80 border border-emerald-700/80 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold tracking-wider text-emerald-200">
            <span>Mã Đơn:</span>
            <span className="text-white font-extrabold">{order.orderCode}</span>
          </div>
        </div>

        {/* Content */}
        <div className="overflow-y-auto flex-1 p-5 space-y-4 text-xs">
          {/* VietQR Section if VietQR chosen */}
          {order.paymentMethod === 'vietqr' && (
            <div className="bg-indigo-50/60 rounded-2xl p-4 border border-indigo-200 text-center space-y-3">
              <div className="flex items-center justify-center gap-1.5 text-xs font-bold text-indigo-950">
                <QrCode className="w-4 h-4 text-indigo-700" />
                <span>Mã VietQR Thanh Toán MBBank (Napas 24/7)</span>
              </div>
              <p className="text-[11px] text-stone-600">
                Mở ứng dụng ngân hàng bất kỳ (Vietcombank, Techcombank, BIDV, MB, MoMo...) và quét mã bên dưới:
              </p>

              <div className="w-48 h-48 mx-auto bg-white p-2 rounded-2xl border-2 border-indigo-200 shadow-md flex items-center justify-center">
                <img
                  src={getVietQRUrl(order.totalAmount, order.orderCode)}
                  alt="VietQR MBBank"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain rounded-xl"
                />
              </div>

              <div className="bg-white rounded-xl p-2.5 border border-indigo-100 text-left space-y-1.5 font-medium">
                <div className="flex justify-between items-center text-stone-700">
                  <span className="text-stone-500">Số tiền:</span>
                  <span className="font-extrabold text-emerald-800 text-sm">
                    {formatCurrencyVND(order.totalAmount)}
                  </span>
                </div>
                <div className="flex justify-between items-center text-stone-700">
                  <span className="text-stone-500">Số TK MBBank:</span>
                  <div className="flex items-center gap-1">
                    <span className="font-mono font-bold">{PINEWOODS_CONTACT.bankInfo.accountNumber}</span>
                    <button
                      onClick={() => handleCopy(PINEWOODS_CONTACT.bankInfo.accountNumber, 'bank')}
                      className="p-1 text-stone-400 hover:text-stone-700"
                    >
                      {copiedBank ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                    </button>
                  </div>
                </div>
                <div className="flex justify-between items-center text-stone-700">
                  <span className="text-stone-500">Nội dung chuyển:</span>
                  <div className="flex items-center gap-1">
                    <span className="font-mono font-bold text-indigo-900">{memoContent}</span>
                    <button
                      onClick={() => handleCopy(memoContent, 'memo')}
                      className="p-1 text-stone-400 hover:text-stone-700"
                    >
                      {copiedMemo ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* COD instructions */}
          {order.paymentMethod === 'cod' && (
            <div className="bg-emerald-50 rounded-2xl p-3.5 border border-emerald-200 flex items-start gap-3">
              <Truck className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
              <div>
                <div className="font-bold text-emerald-950 text-xs">
                  Thanh toán khi nhận hàng (COD): {formatCurrencyVND(order.totalAmount)}
                </div>
                <p className="text-[11px] text-emerald-800 mt-0.5">
                  Quý khách chuẩn bị tiền mặt khi shipper giao tới. Bạn được quyền mở hộp đồng kiểm tra hàng trước khi thanh toán.
                </p>
              </div>
            </div>
          )}

          {/* Delivery & Customer Info */}
          <div className="bg-stone-50 rounded-2xl p-3.5 border border-stone-200 space-y-2">
            <div className="flex items-center gap-1.5 font-bold text-stone-800">
              <MapPin className="w-4 h-4 text-emerald-700" />
              <span>Thông tin nhận hàng</span>
            </div>
            <div className="text-stone-600 space-y-0.5 text-[11px]">
              <div>
                <span className="font-bold text-stone-900">{order.customer.fullName}</span> - {order.customer.phone}
              </div>
              <div>
                {order.customer.streetAddress}, {order.customer.ward}, {order.customer.district}, {order.customer.province}
              </div>
              {order.customer.note && (
                <div className="text-stone-500 italic">Ghi chú: {order.customer.note}</div>
              )}
            </div>
          </div>

          {/* Products Summary */}
          <div className="bg-stone-50 rounded-2xl p-3.5 border border-stone-200 space-y-2">
            <div className="flex items-center justify-between font-bold text-stone-800">
              <div className="flex items-center gap-1.5">
                <Package className="w-4 h-4 text-emerald-700" />
                <span>Sản phẩm ({order.items.length})</span>
              </div>
              <span className="text-emerald-800 font-extrabold">
                {formatCurrencyVND(order.totalAmount)}
              </span>
            </div>
            <div className="space-y-1.5">
              {order.items.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center text-[11px] text-stone-700">
                  <div className="truncate max-w-[240px]">
                    <span className="font-semibold text-stone-900">{item.quantity}x</span> {item.productName}
                    {item.variantName && (
                      <span className="text-stone-400 text-[10px]"> ({item.variantName})</span>
                    )}
                  </div>
                  <span className="font-medium shrink-0">
                    {formatCurrencyVND(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Hotline assistance */}
          <div className="text-center text-[11px] text-stone-500 flex items-center justify-center gap-1">
            <PhoneCall className="w-3.5 h-3.5 text-emerald-700" />
            <span>Hotline hỗ trợ 24/7: </span>
            <a href="tel:0968783188" className="font-bold text-emerald-800 hover:underline">
              {PINEWOODS_CONTACT.hotline}
            </a>
          </div>
        </div>

        {/* Actions */}
        <div className="p-4 bg-stone-50 border-t border-stone-200 flex items-center gap-3">
          <button
            onClick={() => {
              onClose();
              onViewOrderTracking(order.id);
            }}
            id="btn-view-tracking"
            className="flex-1 py-3 px-4 rounded-2xl bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md transition-all active:scale-98"
          >
            <Truck className="w-4 h-4" />
            <span>Theo Dõi Đơn Hàng</span>
          </button>

          <button
            onClick={onClose}
            id="btn-continue-shopping"
            className="py-3 px-4 rounded-2xl border border-stone-300 hover:bg-stone-100 text-stone-700 font-bold text-xs transition-colors"
          >
            Tiếp Tục Mua Sắm
          </button>
        </div>
      </div>
    </div>
  );
};
