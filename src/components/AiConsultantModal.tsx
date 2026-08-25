import React, { useState, useRef, useEffect } from 'react';
import { Product } from '../types';
import { PRODUCTS, PINEWOODS_CONTACT } from '../data/products';
import { formatCurrencyVND } from '../utils/formatters';
import {
  X,
  Send,
  Sparkles,
  Zap,
  Bot,
  User,
  ShoppingBag,
  ArrowRight,
  HelpCircle,
  PhoneCall
} from 'lucide-react';

interface AiConsultantModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
}

interface ChatMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  recommendedProducts?: Product[];
}

export const AiConsultantModal: React.FC<AiConsultantModalProps> = ({
  isOpen,
  onClose,
  onSelectProduct,
}) => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm1',
      sender: 'ai',
      text: 'Xin chào! Tôi là Trợ lý AI PineWoods Vietnam 🌲. Tôi có thể hỗ trợ gì cho không gian sống của bạn hôm nay? (Tư vấn dụng cụ bếp, hộp sắp xếp tủ lạnh, tiện ích phòng tắm hoặc máy gia dụng thông minh)',
      recommendedProducts: [PRODUCTS[0], PRODUCTS[4], PRODUCTS[1]],
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const quickPrompts = [
    'Tư vấn combo đồ dùng nhà bếp tiện ích',
    'Ghế kê chân toilet công thái học có tác dụng gì?',
    'Cách dùng máy làm sữa hạt NutriPro',
    'Kệ dán tường phòng tắm chịu lực thế nào?',
    'Khay trứng tự động lăn hoạt động ra sao?',
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isTyping, isOpen]);

  if (!isOpen) return null;

  const handleSend = (textToSend?: string) => {
    const text = (textToSend || input).trim();
    if (!text) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      let reply = '';
      let matched: Product[] = [];
      const lower = text.toLowerCase();

      if (lower.includes('bếp') || lower.includes('nấu') || lower.includes('rổ') || lower.includes('xay') || lower.includes('gia vị')) {
        reply = 'Dạ đối với gian bếp hiện đại, PineWoods có các sản phẩm cực kỳ tiện ích giúp bạn tiết kiệm thời gian nấu nướng:\n\n1. **Rổ Đa Năng Kèm Chậu Rửa 360°**: Trục xoay tự cân bằng giúp vo gạo, rửa rau củ không bị rơi rớt.\n2. **Máy Xay Tỏi Ớt Cầm Tay Sạc Điện**: Xay tỏi ớt, thịt băm trong 6 giây không cay mắt.\n3. **Kệ Gia Vị Xoay 360°**: Lấy gia vị góc khuất chỉ với 1 cú xoay nhẹ.';
        matched = PRODUCTS.filter((p) => p.category === 'kitchen').slice(0, 3);
      } else if (lower.includes('ghế') || lower.includes('toilet') || lower.includes('tắm') || lower.includes('kệ dán')) {
        reply = 'Dạ phòng tắm tiện nghi và sạch sẽ cùng giải pháp từ PineWoods:\n\n1. **Ghế Kê Chân Toilet Công Thái Học**: Tạo góc 35° tự nhiên theo chuẩn y khoa, giúp bảo vệ đại tràng và giảm táo bón hiệu quả.\n2. **Kệ Treo Tường Không Cần Khoan MaxHold**: Nhôm Space Aluminum chống rỉ 100%, keo dán chịu lực 15kg không đục khoét gạch.';
        matched = PRODUCTS.filter((p) => p.category === 'bathroom').slice(0, 2);
      } else if (lower.includes('sữa hạt') || lower.includes('nutripro') || lower.includes('máy')) {
        reply = 'Dạ Máy Làm Sữa Hạt Mini PineWoods NutriPro 800ml là dòng sản phẩm cao cấp sở hữu:\n\n• Lưỡi dao 8 cánh Inox 304 xay siêu nhuyễn mịn không cần lọc bã.\n• 8 chế độ cảm ứng tiếng Việt (Nấu sữa, cháo dinh dưỡng, sinh tố, tự làm sạch).\n• Chế độ hẹn giờ 12 tiếng và vận hành cách âm êm ái.';
        matched = PRODUCTS.filter((p) => p.id === 'pw-05');
      } else if (lower.includes('trứng') || lower.includes('hộp') || lower.includes('acrylic') || lower.includes('sắp xếp') || lower.includes('tủ lạnh')) {
        reply = 'Dạ để tối ưu không gian tủ lạnh và bàn trang điểm, bạn có thể tham khảo:\n\n• **Khay Trứng 2 Tầng Tự Động Lăn**: Cơ chế dốc 7° tự trượt trứng FIFO, chứa 15 quả tiết kiệm 70% diện tích.\n• **Hộp Mỹ Phẩm Acrylic Trong Suốt**: Dày 3mm, phân chia son môi, cọ và kem dưỡng ngăn nắp.\n• **Bộ Hộp Kín Khí FreshSeal**: Gioăng silicon khóa ẩm giữ thực phẩm tươi ngon gấp 3 lần.';
        matched = PRODUCTS.filter((p) => p.category === 'organizer').slice(0, 3);
      } else {
        reply = `Dạ PineWoods Vietnam hân hạnh phục vụ quý khách với các dòng sản phẩm gia dụng thông minh chính hãng 100%, bảo hành 12-24 tháng, đổi trả miễn phí trong 15 ngày và hỗ trợ đồng kiểm tận tay trước khi thanh toán.\n\nHotline tư vấn trực tiếp 24/7: ${PINEWOODS_CONTACT.hotline}.`;
        matched = PRODUCTS.filter((p) => p.isBestSeller).slice(0, 2);
      }

      const aiMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: reply,
        recommendedProducts: matched,
      };

      setIsTyping(false);
      setMessages((prev) => [...prev, aiMsg]);
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-2 sm:p-4 overflow-y-auto animate-fadeIn">
      <div
        id="ai-consultant-modal"
        className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl h-[85vh] sm:h-[80vh] flex flex-col overflow-hidden animate-scaleUp"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-800 to-emerald-950 text-white px-5 py-3.5 flex items-center justify-between shadow-md">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-emerald-200 border border-white/20">
              <Bot className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-1.5 font-bold text-sm">
                <span>PineWoods AI Assistant</span>
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              </div>
              <p className="text-[11px] text-emerald-200">
                Tư vấn chọn sản phẩm & giải pháp không gian sống
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-white/80 hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-stone-50/50 text-xs">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-2.5 ${
                msg.sender === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              {msg.sender === 'ai' && (
                <div className="w-7 h-7 rounded-xl bg-emerald-800 text-white flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
                  <Sparkles className="w-4 h-4" />
                </div>
              )}

              <div
                className={`max-w-[85%] rounded-2xl p-3.5 space-y-2.5 shadow-xs ${
                  msg.sender === 'user'
                    ? 'bg-emerald-800 text-white font-medium rounded-tr-xs'
                    : 'bg-white border border-stone-200 text-stone-800 rounded-tl-xs'
                }`}
              >
                <p className="whitespace-pre-line leading-relaxed">{msg.text}</p>

                {/* Recommended Products Attachment */}
                {msg.recommendedProducts && msg.recommendedProducts.length > 0 && (
                  <div className="pt-2 border-t border-stone-100 space-y-2">
                    <div className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider">
                      Sản phẩm gợi ý:
                    </div>
                    <div className="space-y-1.5">
                      {msg.recommendedProducts.map((p) => (
                        <div
                          key={p.id}
                          onClick={() => {
                            onClose();
                            onSelectProduct(p);
                          }}
                          className="flex items-center justify-between p-2 rounded-xl bg-stone-50 hover:bg-emerald-50/80 border border-stone-200/80 cursor-pointer transition-colors"
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <img
                              src={p.thumbnail}
                              alt=""
                              referrerPolicy="no-referrer"
                              className="w-9 h-9 rounded-lg object-cover border border-stone-200 shrink-0"
                            />
                            <div className="truncate text-left">
                              <div className="font-bold text-[11px] text-stone-900 truncate">
                                {p.name}
                              </div>
                              <div className="text-emerald-800 font-extrabold text-[10px]">
                                {formatCurrencyVND(p.price)}
                              </div>
                            </div>
                          </div>
                          <span className="text-[10px] font-bold text-emerald-800 bg-white px-2 py-1 rounded-md border border-stone-200 shrink-0 flex items-center gap-0.5">
                            Xem <ArrowRight className="w-3 h-3" />
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex gap-2.5 items-center text-stone-400 text-xs pl-2">
              <div className="w-7 h-7 rounded-xl bg-emerald-800 text-white flex items-center justify-center">
                <Sparkles className="w-4 h-4" />
              </div>
              <span className="bg-white px-3 py-2 rounded-2xl border border-stone-200 animate-pulse">
                PineWoods AI đang soạn câu trả lời...
              </span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Suggestion Chips */}
        <div className="px-3 py-2 bg-white border-t border-stone-200 flex gap-1.5 overflow-x-auto no-scrollbar">
          {quickPrompts.map((p, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(p)}
              className="text-[10px] px-2.5 py-1.5 rounded-xl bg-stone-100 hover:bg-emerald-50 text-stone-700 hover:text-emerald-800 border border-stone-200/80 whitespace-nowrap font-medium transition-colors shrink-0"
            >
              {p}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div className="p-3 bg-white border-t border-stone-200 flex items-center gap-2">
          <input
            type="text"
            placeholder="Hỏi PineWoods AI về sản phẩm, bảo hành, kích thước..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            className="flex-1 px-3.5 py-2.5 bg-stone-50 border border-stone-300 rounded-2xl text-xs focus:outline-none focus:ring-1 focus:ring-emerald-700"
          />
          <button
            onClick={() => handleSend()}
            disabled={!input.trim()}
            className="w-10 h-10 rounded-2xl bg-emerald-800 hover:bg-emerald-900 disabled:opacity-40 text-white flex items-center justify-center shadow-md active:scale-95 transition-all"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
