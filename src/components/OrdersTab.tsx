import React, { useState } from 'react';
import { Order, OrderStatus } from '../types';
import { formatCurrencyVND, getVietQRUrl } from '../utils/formatters';
import { PINEWOODS_CONTACT } from '../data/products';
import {
  Search,
  Package,
  Truck,
  CheckCircle2,
  Clock,
  MapPin,
  QrCode,
  FileText,
  PhoneCall,
  Calendar,
  AlertCircle,
  CreditCard,
  ChevronRight,
  ExternalLink,
  Printer
} from 'lucide-react';

interface OrdersTabProps {
  orders: Order[];
  activeTrackingOrderId?: string | null;
  onSelectProductById: (productId: string) => void;
}

export const OrdersTab: React.FC<OrdersTabProps> = ({
  orders,
  activeTrackingOrderId,
  onSelectProductById,
}) => {
  const [searchCode, setSearchCode] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(() => {
    if (activeTrackingOrderId) {
      return orders.find((o) => o.id === activeTrackingOrderId) || orders[0] || null;
    }
    return orders[0] || null;
  });

  const [showReceiptModal, setShowReceiptModal] = useState(false);

  const filteredOrders = orders.filter((o) => {
    if (!searchCode.trim()) return true;
    const q = searchCode.toLowerCase().trim();
    return (
      o.orderCode.toLowerCase().includes(q) ||
      o.customer.phone.includes(q) ||
      o.customer.fullName.toLowerCase().includes(q)
    );
  });

  const getStatusBadge = (status: OrderStatus) => {
    switch (status) {
      case 'pending':
        return (
          <span className="bg-amber-50 text-amber-800 border border-amber-200 px-2 py-0.5 rounded-full text-[10px] font-bold">
            Chờ xác nhận
          </span>
        );
      case 'confirmed':
        return (
          <span className="bg-blue-50 text-blue-800 border border-blue-200 px-2 py-0.5 rounded-full text-[10px] font-bold">
            Đã xác nhận
          </span>
        );
      case 'packing':
        return (
          <span className="bg-purple-50 text-purple-800 border border-purple-200 px-2 py-0.5 rounded-full text-[10px] font-bold">
            Đang đóng gói
          </span>
        );
      case 'shipping':
        return (
          <span className="bg-indigo-50 text-indigo-800 border border-indigo-200 px-2 py-0.5 rounded-full text-[10px] font-bold flex items-center gap-1">
            <Truck className="w-3 h-3" /> Đang giao hàng
          </span>
        );
      case 'delivered':
        return (
          <span className="bg-emerald-50 text-emerald-800 border border-emerald-200 px-2 py-0.5 rounded-full text-[10px] font-bold flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3" /> Giao thành công
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-5 pb-12 animate-fadeIn">
      {/* Search Order Bar */}
      <div className="bg-white p-4 rounded-3xl border border-stone-200 shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-extrabold text-sm sm:text-base text-stone-900">
              Tra Cứu & Theo Dõi Đơn Hàng
            </h2>
            <p className="text-xs text-stone-500">
              Nhập mã đơn hàng (VD: PW-89241) hoặc số điện thoại để tra cứu
            </p>
          </div>
        </div>

        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
          <input
            type="text"
            placeholder="Tìm theo mã đơn hàng hoặc SĐT đặt hàng..."
            value={searchCode}
            onChange={(e) => setSearchCode(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-stone-50 border border-stone-300 rounded-2xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700/20 focus:border-emerald-700"
          />
        </div>
      </div>

      {orders.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-3xl border border-stone-200 p-8 space-y-3">
          <div className="w-16 h-16 rounded-full bg-stone-100 text-stone-400 flex items-center justify-center mx-auto">
            <Package className="w-8 h-8" />
          </div>
          <h3 className="font-bold text-stone-800 text-sm">Chưa có đơn hàng nào</h3>
          <p className="text-xs text-stone-500 max-w-xs mx-auto">
            Sau khi đặt mua sản phẩm tại PineWoods, bạn có thể theo dõi tiến độ giao hàng tại đây.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-start">
          {/* Orders List Column */}
          <div className="space-y-3">
            <div className="text-xs font-bold text-stone-700 uppercase tracking-wider">
              Danh sách đơn hàng ({filteredOrders.length})
            </div>

            <div className="space-y-2.5">
              {filteredOrders.map((order) => (
                <div
                  key={order.id}
                  onClick={() => setSelectedOrder(order)}
                  className={`p-3.5 rounded-2xl border cursor-pointer transition-all ${
                    selectedOrder?.id === order.id
                      ? 'bg-emerald-50/70 border-emerald-800 shadow-md ring-1 ring-emerald-800'
                      : 'bg-white border-stone-200 hover:border-stone-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-mono font-black text-xs text-stone-900">
                      {order.orderCode}
                    </span>
                    {getStatusBadge(order.orderStatus)}
                  </div>

                  <div className="text-xs text-stone-600 space-y-1">
                    <div className="flex items-center gap-1.5 text-stone-500 text-[11px]">
                      <Calendar className="w-3 h-3 text-stone-400" />
                      <span>{order.createdAt}</span>
                    </div>
                    <div className="font-medium text-stone-800 line-clamp-1">
                      {order.items.map((i) => i.productName).join(', ')}
                    </div>
                  </div>

                  <div className="mt-2 pt-2 border-t border-stone-200/80 flex items-center justify-between text-xs">
                    <span className="text-stone-500 text-[11px]">
                      {order.items.reduce((s, i) => s + i.quantity, 0)} sản phẩm
                    </span>
                    <span className="font-extrabold text-emerald-900">
                      {formatCurrencyVND(order.totalAmount)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Detailed Selected Order Column */}
          {selectedOrder && (
            <div className="lg:col-span-2 bg-white rounded-3xl border border-stone-200 shadow-sm p-4 sm:p-6 space-y-5">
              {/* Top Order Overview */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-stone-200 gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-black text-stone-900">
                      Đơn hàng #{selectedOrder.orderCode}
                    </h3>
                    {getStatusBadge(selectedOrder.orderStatus)}
                  </div>
                  <p className="text-xs text-stone-500 mt-0.5">
                    Ngày tạo: {selectedOrder.createdAt} • Dự kiến giao: {selectedOrder.estimatedDelivery}
                  </p>
                </div>

                <button
                  onClick={() => setShowReceiptModal(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-stone-300 hover:bg-stone-50 text-stone-700 text-xs font-bold transition-colors"
                >
                  <FileText className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Hóa đơn bán lẻ</span>
                </button>
              </div>

              {/* Live Tracking Timeline */}
              <div className="space-y-3">
                <div className="text-xs font-bold text-stone-800 uppercase tracking-wider flex items-center gap-1.5">
                  <Truck className="w-4 h-4 text-emerald-700" />
                  <span>Tiến độ giao hàng</span>
                </div>

                <div className="relative pl-6 space-y-4 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-stone-200">
                  {selectedOrder.timeline.map((step, idx) => (
                    <div key={idx} className="relative">
                      <div
                        className={`absolute -left-6 top-0.5 w-4 h-4 rounded-full border-2 flex items-center justify-center transition-colors ${
                          step.completed
                            ? 'bg-emerald-800 border-emerald-800 text-white'
                            : 'bg-white border-stone-300'
                        }`}
                      >
                        {step.completed && <CheckCircle2 className="w-2.5 h-2.5" />}
                      </div>
                      <div>
                        <div className="flex items-baseline gap-2">
                          <span
                            className={`text-xs font-bold ${
                              step.completed ? 'text-stone-900' : 'text-stone-400'
                            }`}
                          >
                            {step.title}
                          </span>
                          <span className="text-[10px] text-stone-400 font-mono">
                            {step.time}
                          </span>
                        </div>
                        <p className="text-[11px] text-stone-500 mt-0.5">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Delivery Address & Customer */}
              <div className="bg-stone-50 rounded-2xl p-4 border border-stone-200/80 space-y-2 text-xs">
                <div className="font-bold text-stone-800 flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-emerald-700" />
                  <span>Địa chỉ giao hàng & Đồng kiểm</span>
                </div>
                <div className="text-stone-700 space-y-0.5 text-[11px]">
                  <div>
                    <span className="font-bold text-stone-900">{selectedOrder.customer.fullName}</span> ({selectedOrder.customer.phone})
                  </div>
                  <div>
                    {selectedOrder.customer.streetAddress}, {selectedOrder.customer.ward}, {selectedOrder.customer.district}, {selectedOrder.customer.province}
                  </div>
                  {selectedOrder.customer.note && (
                    <div className="text-stone-500 italic">Ghi chú: {selectedOrder.customer.note}</div>
                  )}
                </div>
              </div>

              {/* Order Items Table */}
              <div className="space-y-2">
                <div className="text-xs font-bold text-stone-800 uppercase tracking-wider">
                  Sản phẩm trong đơn ({selectedOrder.items.length})
                </div>

                <div className="divide-y divide-stone-100 border border-stone-200 rounded-2xl overflow-hidden bg-white">
                  {selectedOrder.items.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-3 flex items-center justify-between gap-3 hover:bg-stone-50 transition-colors"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={item.thumbnail}
                          alt={item.productName}
                          referrerPolicy="no-referrer"
                          className="w-12 h-12 rounded-xl object-cover border border-stone-200 shrink-0"
                        />
                        <div className="min-w-0">
                          <h4 className="text-xs font-bold text-stone-900 truncate">
                            {item.productName}
                          </h4>
                          {item.variantName && (
                            <span className="text-[10px] text-stone-500">
                              Phân loại: {item.variantName}
                            </span>
                          )}
                          <div className="text-[11px] text-stone-500 mt-0.5">
                            Số lượng: {item.quantity} x {formatCurrencyVND(item.price)}
                          </div>
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        <div className="font-extrabold text-xs text-stone-900">
                          {formatCurrencyVND(item.price * item.quantity)}
                        </div>
                        <button
                          onClick={() => onSelectProductById(item.productId)}
                          className="text-[10px] text-emerald-800 hover:underline font-semibold"
                        >
                          Xem sản phẩm
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Price Calculation Summary */}
              <div className="bg-stone-50 rounded-2xl p-4 border border-stone-200 text-xs space-y-1.5">
                <div className="flex justify-between text-stone-600">
                  <span>Tạm tính hàng:</span>
                  <span>{formatCurrencyVND(selectedOrder.subtotal)}</span>
                </div>
                {selectedOrder.discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-700 font-semibold">
                    <span>Mã giảm giá ({selectedOrder.voucherCode || 'Ưu đãi'}):</span>
                    <span>-{formatCurrencyVND(selectedOrder.discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-stone-600">
                  <span>Phí vận chuyển:</span>
                  <span>
                    {selectedOrder.shippingFee === 0
                      ? 'MIỄN PHÍ'
                      : formatCurrencyVND(selectedOrder.shippingFee)}
                  </span>
                </div>
                <div className="flex justify-between text-stone-600">
                  <span>Phương thức thanh toán:</span>
                  <span className="font-bold text-stone-800 uppercase">
                    {selectedOrder.paymentMethod === 'vietqr'
                      ? 'VietQR MBBank'
                      : selectedOrder.paymentMethod === 'momo'
                      ? 'Ví MoMo'
                      : 'Tiền mặt khi nhận (COD)'}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-black text-stone-900 pt-2 border-t border-stone-200">
                  <span>Tổng thanh toán:</span>
                  <span className="text-emerald-900 text-base">
                    {formatCurrencyVND(selectedOrder.totalAmount)}
                  </span>
                </div>
              </div>

              {/* VietQR Quick Scan if not paid yet */}
              {selectedOrder.paymentMethod === 'vietqr' && selectedOrder.paymentStatus === 'pending' && (
                <div className="p-4 bg-indigo-50/50 rounded-2xl border border-indigo-200 flex flex-col sm:flex-row items-center gap-4">
                  <img
                    src={getVietQRUrl(selectedOrder.totalAmount, selectedOrder.orderCode)}
                    alt="VietQR"
                    referrerPolicy="no-referrer"
                    className="w-24 h-24 rounded-xl border border-indigo-200 bg-white p-1 shrink-0"
                  />
                  <div className="text-xs space-y-1 text-center sm:text-left">
                    <div className="font-bold text-indigo-950">
                      Mã VietQR Chuyển Khoản Đơn #{selectedOrder.orderCode}
                    </div>
                    <p className="text-[11px] text-stone-600">
                      Quét mã bằng App Ngân Hàng MBBank, VCB, Techcombank... để tự động điền đúng số tiền {formatCurrencyVND(selectedOrder.totalAmount)}.
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Retail Invoice Modal */}
      {showReceiptModal && selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-3 overflow-y-auto animate-fadeIn">
          <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl p-6 space-y-4 border border-stone-300">
            <div className="flex items-start justify-between border-b border-stone-200 pb-3">
              <div>
                <h3 className="font-black text-base text-emerald-900">
                  PINEWOODS VIETNAM
                </h3>
                <p className="text-[10px] text-stone-500">
                  51 K-Town, Vinhomes Ocean Park 2, Văn Giang, Hưng Yên
                </p>
                <p className="text-[10px] text-stone-500">Hotline: 096 878 31 88</p>
              </div>
              <div className="text-right">
                <span className="text-xs font-mono font-bold bg-stone-100 px-2 py-1 rounded">
                  {selectedOrder.orderCode}
                </span>
                <p className="text-[10px] text-stone-400 mt-1">{selectedOrder.createdAt}</p>
              </div>
            </div>

            <div className="text-center py-1">
              <h2 className="text-sm font-black uppercase text-stone-900 tracking-wider">
                HÓA ĐƠN BÁN LẺ & PHIẾU GIAO HÀNG
              </h2>
            </div>

            <div className="text-xs text-stone-700 space-y-0.5 bg-stone-50 p-2.5 rounded-xl border border-stone-200">
              <div><strong>Khách hàng:</strong> {selectedOrder.customer.fullName}</div>
              <div><strong>Số điện thoại:</strong> {selectedOrder.customer.phone}</div>
              <div><strong>Địa chỉ:</strong> {selectedOrder.customer.streetAddress}, {selectedOrder.customer.province}</div>
            </div>

            <table className="w-full text-xs text-stone-700 border-collapse">
              <thead>
                <tr className="border-b border-stone-200 text-stone-500 text-left">
                  <th className="py-1">Sản phẩm</th>
                  <th className="py-1 text-center">SL</th>
                  <th className="py-1 text-right">Đơn giá</th>
                  <th className="py-1 text-right">Thành tiền</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {selectedOrder.items.map((item, i) => (
                  <tr key={i}>
                    <td className="py-1.5 font-medium">{item.productName}</td>
                    <td className="py-1.5 text-center">{item.quantity}</td>
                    <td className="py-1.5 text-right">{formatCurrencyVND(item.price)}</td>
                    <td className="py-1.5 text-right font-bold">
                      {formatCurrencyVND(item.price * item.quantity)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="border-t border-stone-200 pt-2 text-xs space-y-1 text-right">
              <div>Tạm tính: {formatCurrencyVND(selectedOrder.subtotal)}</div>
              {selectedOrder.discountAmount > 0 && (
                <div className="text-emerald-700">
                  Giảm giá voucher: -{formatCurrencyVND(selectedOrder.discountAmount)}
                </div>
              )}
              <div>Phí vận chuyển: {selectedOrder.shippingFee === 0 ? '0đ' : formatCurrencyVND(selectedOrder.shippingFee)}</div>
              <div className="text-sm font-black text-emerald-950 pt-1 border-t border-stone-200">
                Tổng cộng: {formatCurrencyVND(selectedOrder.totalAmount)}
              </div>
            </div>

            <div className="pt-2 flex justify-between items-center text-[10px] text-stone-500 border-t border-stone-200">
              <span>Cảm ơn quý khách đã mua sắm tại PineWoods!</span>
              <button
                onClick={() => setShowReceiptModal(false)}
                className="px-4 py-1.5 bg-emerald-800 text-white rounded-xl font-bold hover:bg-emerald-900"
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
