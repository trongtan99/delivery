import React, { useState } from 'react';
import { PINEWOODS_CONTACT } from '../data/products';
import {
  User,
  Crown,
  ShieldCheck,
  RotateCcw,
  Truck,
  PhoneCall,
  Mail,
  MapPin,
  Clock,
  ExternalLink,
  ChevronRight,
  Gift,
  Award,
  Sparkles,
  HelpCircle,
  MessageSquare
} from 'lucide-react';

interface AccountTabProps {
  onOpenConsultant: () => void;
  orderCount: number;
}

export const AccountTab: React.FC<AccountTabProps> = ({ onOpenConsultant, orderCount }) => {
  const [activePolicy, setActivePolicy] = useState<string | null>(null);

  const memberTiers = [
    {
      name: 'Thành Viên Mới',
      minSpend: '0đ',
      cashback: '1%',
      perks: 'Tặng voucher WELCOME50K, ưu đãi sinh nhật',
      current: orderCount <= 1,
    },
    {
      name: 'Hạng Bạc (Silver)',
      minSpend: '1.000.000đ',
      cashback: '3%',
      perks: 'Miễn phí vận chuyển mọi đơn hàng từ 150K',
      current: orderCount > 1 && orderCount <= 3,
    },
    {
      name: 'Hạng Vàng (Gold)',
      minSpend: '3.000.000đ',
      cashback: '5%',
      perks: 'Quà tặng độc quyền định kỳ, ưu tiên đổi trả trong 24h',
      current: orderCount > 3 && orderCount <= 6,
    },
    {
      name: 'Kim Cương (Diamond)',
      minSpend: '7.000.000đ',
      cashback: '8%',
      perks: 'Tư vấn riêng 1-1, trải nghiệm sản phẩm mới miễn phí',
      current: orderCount > 6,
    },
  ];

  return (
    <div className="space-y-5 pb-12 animate-fadeIn">
      {/* User Profile Card & Membership */}
      <div className="bg-gradient-to-br from-emerald-800 to-emerald-950 text-white rounded-3xl p-5 sm:p-6 shadow-xl relative overflow-hidden">
        <div className="relative z-10 flex items-center justify-between">
          <div className="flex items-center gap-3.5">
            <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-emerald-200">
              <User className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h2 className="font-bold text-base sm:text-lg text-white">
                  Khách Hàng Thân Thiết
                </h2>
                <span className="bg-amber-400 text-stone-900 text-[10px] font-black px-2 py-0.5 rounded-full flex items-center gap-0.5">
                  <Crown className="w-3 h-3" /> VIP Bạc
                </span>
              </div>
              <p className="text-xs text-emerald-200 mt-0.5">
                SĐT: 0987 *** 321 • {orderCount} đơn hàng đã đặt
              </p>
            </div>
          </div>

          <div className="text-right hidden sm:block">
            <div className="text-[10px] text-emerald-300 uppercase tracking-wider font-semibold">
              Điểm tích lũy
            </div>
            <div className="text-xl font-black text-amber-300">450 Điểm</div>
          </div>
        </div>

        {/* Member Tier Progress Bar */}
        <div className="mt-5 pt-4 border-t border-white/10 relative z-10 space-y-1.5">
          <div className="flex justify-between text-xs text-emerald-200">
            <span>Tiến độ nâng hạng Vàng (Gold)</span>
            <span className="font-bold text-white">65%</span>
          </div>
          <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
            <div className="w-[65%] h-full bg-gradient-to-r from-amber-400 to-amber-300 rounded-full" />
          </div>
        </div>
      </div>

      {/* Membership Perks Table */}
      <div className="bg-white rounded-3xl p-4 sm:p-5 border border-stone-200/80 shadow-xs space-y-3">
        <div className="flex items-center gap-2">
          <Award className="w-5 h-5 text-amber-500" />
          <h3 className="font-extrabold text-sm text-stone-900">
            Đặc Quyền Hội Viên PineWoods Club
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {memberTiers.map((tier, idx) => (
            <div
              key={idx}
              className={`p-3 rounded-2xl border transition-all ${
                tier.current
                  ? 'bg-amber-50/60 border-amber-300 shadow-xs'
                  : 'bg-stone-50/50 border-stone-200'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-xs text-stone-900 flex items-center gap-1.5">
                  <Crown className="w-3.5 h-3.5 text-amber-500" />
                  {tier.name}
                </span>
                <span className="text-[10px] font-bold text-emerald-800 bg-emerald-100/70 px-2 py-0.2 rounded-md">
                  Hoàn tiền {tier.cashback}
                </span>
              </div>
              <p className="text-[11px] text-stone-600 leading-snug">{tier.perks}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Company Contact Information */}
      <div className="bg-white rounded-3xl p-4 sm:p-5 border border-stone-200/80 shadow-xs space-y-3.5">
        <div className="flex items-center gap-2">
          <MapPin className="w-5 h-5 text-emerald-700" />
          <h3 className="font-extrabold text-sm text-stone-900">
            Thông Tin Trụ Sở & Showroom PineWoods
          </h3>
        </div>

        <div className="space-y-2.5 text-xs text-stone-700">
          <div className="flex items-start gap-2.5 bg-stone-50 p-2.5 rounded-xl">
            <MapPin className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-stone-900">Địa chỉ showroom:</span>
              <p className="text-stone-600 mt-0.5">{PINEWOODS_CONTACT.address}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div className="flex items-center gap-2.5 bg-stone-50 p-2.5 rounded-xl">
              <PhoneCall className="w-4 h-4 text-emerald-700 shrink-0" />
              <div>
                <span className="font-bold text-stone-900">Hotline 24/7:</span>
                <a
                  href={`tel:${PINEWOODS_CONTACT.hotline}`}
                  className="block font-bold text-emerald-800 hover:underline"
                >
                  {PINEWOODS_CONTACT.hotline}
                </a>
              </div>
            </div>

            <div className="flex items-center gap-2.5 bg-stone-50 p-2.5 rounded-xl">
              <Mail className="w-4 h-4 text-emerald-700 shrink-0" />
              <div>
                <span className="font-bold text-stone-900">Email hỗ trợ:</span>
                <p className="text-stone-600">{PINEWOODS_CONTACT.email}</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 bg-stone-50 p-2.5 rounded-xl">
            <Clock className="w-4 h-4 text-emerald-700 shrink-0" />
            <div>
              <span className="font-bold text-stone-900">Thời gian làm việc:</span>
              <p className="text-stone-600">{PINEWOODS_CONTACT.workingHours}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Pine Woods Guarantees & Policies */}
      <div className="bg-white rounded-3xl p-4 sm:p-5 border border-stone-200/80 shadow-xs space-y-3">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-emerald-700" />
          <h3 className="font-extrabold text-sm text-stone-900">
            Chính Sách & Cam Kết Dịch Vụ
          </h3>
        </div>

        <div className="space-y-2 text-xs">
          <div className="border border-stone-200 rounded-2xl p-3 bg-stone-50/50 space-y-1">
            <div className="font-bold text-stone-900 flex items-center gap-1.5 text-xs">
              <RotateCcw className="w-3.5 h-3.5 text-emerald-700" />
              <span>Chính sách đổi trả 15 ngày miễn phí</span>
            </div>
            <p className="text-[11px] text-stone-600 leading-relaxed">
              Khách hàng được đổi trả sản phẩm trong vòng 15 ngày kể từ ngày nhận hàng nếu có lỗi từ nhà sản xuất hoặc sản phẩm không đúng mô tả.
            </p>
          </div>

          <div className="border border-stone-200 rounded-2xl p-3 bg-stone-50/50 space-y-1">
            <div className="font-bold text-stone-900 flex items-center gap-1.5 text-xs">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
              <span>Chính sách đồng kiểm khi nhận hàng</span>
            </div>
            <p className="text-[11px] text-stone-600 leading-relaxed">
              Quý khách có quyền mở bưu kiện kiểm tra đúng mẫu mã, màu sắc và độ nguyên vẹn của sản phẩm trước khi thanh toán tiền cho nhân viên giao hàng.
            </p>
          </div>

          <div className="border border-stone-200 rounded-2xl p-3 bg-stone-50/50 space-y-1">
            <div className="font-bold text-stone-900 flex items-center gap-1.5 text-xs">
              <Truck className="w-3.5 h-3.5 text-emerald-700" />
              <span>Chính sách giao hàng siêu tốc 1 - 2 ngày</span>
            </div>
            <p className="text-[11px] text-stone-600 leading-relaxed">
              Đơn hàng tại Hà Nội và TP.HCM được xử lý và giao trong 24-48 giờ làm việc. Miễn phí vận chuyển toàn quốc cho đơn hàng từ 250.000đ.
            </p>
          </div>
        </div>
      </div>

      {/* AI Assistant Quick Trigger */}
      <button
        onClick={onOpenConsultant}
        className="w-full p-4 rounded-3xl bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs sm:text-sm flex items-center justify-between shadow-lg shadow-emerald-900/20 active:scale-98 transition-all"
      >
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center">
            <MessageSquare className="w-4 h-4 text-emerald-200" />
          </div>
          <div className="text-left">
            <div>Trợ Lý AI Tư Vấn Thông Minh PineWoods</div>
            <div className="text-[11px] font-normal text-emerald-200">
              Giải đáp thắc mắc về kích thước, công năng sản phẩm 24/7
            </div>
          </div>
        </div>
        <ChevronRight className="w-5 h-5 text-emerald-300" />
      </button>
    </div>
  );
};
