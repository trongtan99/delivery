import { Product, Voucher } from '../types';

export const PINEWOODS_CONTACT = {
  brandName: 'PINEWOODS VIETNAM',
  tagline: 'Tiện Ích Cho Cuộc Sống Thêm Thông Minh & Gọn Gàng',
  hotline: '096 878 31 88',
  email: 'pinewoods68@gmail.com',
  address: '51 K-Town, Vinhomes Ocean Park 2, Văn Giang, Hưng Yên, Việt Nam',
  website: 'https://pinewoods.com.vn',
  workingHours: 'T2 - T6: 8:30 - 17:30 | T7: 8:30 - 12:00',
  bankInfo: {
    bankName: 'MBBank (Ngân hàng Quân Đội)',
    accountNumber: '0968783188',
    accountName: 'CONG TY TNHH PINEWOODS VIETNAM',
    branch: 'Chi nhánh Hà Nội',
  },
  momoInfo: {
    phone: '0968783188',
    name: 'PINEWOODS VIETNAM',
  }
};

export const CATEGORIES = [
  {
    id: 'all',
    name: 'Tất cả',
    icon: 'Sparkles',
    count: 12,
  },
  {
    id: 'kitchen',
    name: 'Nhà bếp thông minh',
    icon: 'UtensilsCrossed',
    count: 4,
    description: 'Dụng cụ sơ chế, nấu nướng và thiết bị bếp tiện ích hiện đại',
  },
  {
    id: 'organizer',
    name: 'Hộp & Khay sắp xếp',
    icon: 'Boxes',
    count: 3,
    description: 'Hộp acrylic trong suốt, khay lăn trứng và kệ phân loại',
  },
  {
    id: 'bathroom',
    name: 'Tiện ích phòng tắm',
    icon: 'Bath',
    count: 3,
    description: 'Ghế kê chân công thái học, kệ dán tường chịu lực không khoan',
  },
  {
    id: 'smart-appliances',
    name: 'Thiết bị điện gia dụng',
    icon: 'Zap',
    count: 2,
    description: 'Máy sữa hạt mini, máy xay sạc pin và thùng rác cảm ứng',
  },
];

export const VOUCHERS: Voucher[] = [
  {
    code: 'PINEWOODS10',
    title: 'Giảm 10% đơn từ 300K',
    description: 'Áp dụng cho mọi sản phẩm thuộc thương hiệu PineWoods',
    discountType: 'percent',
    value: 10,
    minOrder: 300000,
    maxDiscount: 100000,
    expiryDate: '31/12/2026',
  },
  {
    code: 'FREESHIP',
    title: 'Miễn phí vận chuyển toàn quốc',
    description: 'Giảm tối đa 30K phí ship cho đơn từ 250K',
    discountType: 'fixed',
    value: 30000,
    minOrder: 250000,
    expiryDate: '31/12/2026',
  },
  {
    code: 'WELCOME50K',
    title: 'Giảm ngay 50.000đ',
    description: 'Ưu đãi đặc biệt cho thành viên mới với đơn từ 500K',
    discountType: 'fixed',
    value: 50000,
    minOrder: 500000,
    expiryDate: '31/12/2026',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'pw-01',
    name: 'Rổ Đa Năng Kèm Chậu Rửa Tiện Lợi PineWoods',
    slug: 'ro-da-nang-kem-chau-rua-tien-loi-pinewoods',
    category: 'kitchen',
    categoryName: 'Nhà bếp thông minh',
    price: 189000,
    originalPrice: 290000,
    discountPercent: 35,
    rating: 4.9,
    reviewCount: 342,
    soldCount: 1840,
    inStock: true,
    stockCount: 85,
    isBestSeller: true,
    isFlashSale: true,
    thumbnail: 'https://images.unsplash.com/photo-1590794056226-79ef3a8147e1?q=80&w=800&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1590794056226-79ef3a8147e1?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1540420773420-3366772f4999?q=80&w=800&auto=format&fit=crop',
    ],
    shortDescription: 'Thiết kế 2 trong 1 thông minh: rổ thoát nước xoay 360 độ kèm chậu ngâm rửa rau củ quả không rơi rớt.',
    description: `Rổ đa năng kèm chậu rửa PineWoods là giải pháp hoàn hảo cho căn bếp hiện đại. Với cơ chế trục xoay ly tâm 360 độ, bạn có thể dễ dàng chắt nước rau củ quả, vo gạo, rửa trái cây mà không lo thức ăn bị rơi ra ngoài.

Sản phẩm được gia công từ nhựa PP nguyên sinh cao cấp chịu nhiệt, không chứa BPA độc hại, an toàn tuyệt đối cho sức khỏe cả gia đình.`,
    features: [
      'Trục xoay kép 360 độ tự cân bằng, nghiêng chắt nước không rơi thực phẩm',
      'Lỗ thoát nước dạng tổ ong phân bổ đều, thoát nước siêu nhanh',
      'Tay cầm dài công thái học chống trơn trượt, dễ cầm nắm một tay',
      'Chất liệu nhựa PP cao cấp dày dặn, chịu nhiệt tới 120°C, bền bỉ',
      'Dễ dàng tháo rời thành 2 phần độc lập để sử dụng làm chậu đựng hoặc rổ ráo nước'
    ],
    specs: {
      brand: 'PineWoods Vietnam',
      origin: 'Việt Nam',
      material: 'Nhựa PP nguyên sinh cao cấp kháng khuẩn (Food-grade)',
      dimensions: '30cm x 25cm x 12cm',
      weight: '420g',
      warranty: '12 tháng chính hãng (1 đổi 1 trong 15 ngày)',
      model: 'PW-KBS01',
    },
    variants: {
      type: 'color',
      options: [
        { id: 'v-white-green', name: 'Trắng Phối Xanh Matcha', image: 'https://images.unsplash.com/photo-1590794056226-79ef3a8147e1?q=80&w=800&auto=format&fit=crop' },
        { id: 'v-cream-beige', name: 'Kem Be Tối Giản', image: 'https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?q=80&w=800&auto=format&fit=crop' },
        { id: 'v-grey-nordic', name: 'Xám Bắc Âu Tinh Tế', image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?q=80&w=800&auto=format&fit=crop' }
      ]
    },
    reviews: [
      {
        id: 'r1',
        userName: 'Nguyễn Thị Mai Lan',
        rating: 5,
        date: '2026-08-18',
        comment: 'Rổ dày dặn lắm nha mọi người, rửa rau vo gạo không sợ rơi ra ngoài hạt nào. Giao hàng HN chỉ 1 ngày là tới.',
        verified: true,
        variantSelected: 'Trắng Phối Xanh Matcha',
        likes: 18
      },
      {
        id: 'r2',
        userName: 'Trần Hoàng Bách',
        rating: 5,
        date: '2026-08-12',
        comment: 'Nhựa chuẩn không mùi, dùng rất êm tay. Đóng gói hộp PineWoods cẩn thận, có phiếu bảo hành đầy đủ.',
        verified: true,
        variantSelected: 'Kem Be Tối Giản',
        likes: 12
      }
    ]
  },
  {
    id: 'pw-02',
    name: 'Ghế Kê Chân Toilet Công Thái Học PineWoods Ergonomic',
    slug: 'ghe-ke-chan-toilet-cong-thai-hoc-pinewoods',
    category: 'bathroom',
    categoryName: 'Tiện ích phòng tắm',
    price: 165000,
    originalPrice: 250000,
    discountPercent: 34,
    rating: 4.9,
    reviewCount: 489,
    soldCount: 2310,
    inStock: true,
    stockCount: 120,
    isBestSeller: true,
    thumbnail: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=800&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1620626011761-996317b8d101?q=80&w=800&auto=format&fit=crop',
    ],
    shortDescription: 'Thiết kế góc ngồi chuẩn 35 độ khoa học hỗ trợ hệ tiêu hóa tự nhiên, giảm táo bón và bảo vệ cột sống.',
    description: `Ghế kê chân toilet PineWoods được nghiên cứu theo nguyên lý góc gập cơ thể 35 độ, mô phỏng tư thế ngồi xổm tự nhiên giúp mở thẳng cơ mu trực tràng, bài tiết dễ dàng hơn và ngăn ngừa trĩ, táo bón hiệu quả.

Thiết kế lòng cung ôm trọn chân bồn cầu, tiết kiệm diện tích tối đa cho phòng tắm, bề mặt có gai massage chống trượt và chân đệm cao su bám sàn cực chắc.`,
    features: [
      'Tạo góc nghiêng 35° chuẩn y khoa, giúp ruột thẳng tự nhiên',
      'Thiết kế lòng chữ U ôm khít chân bồn cầu, cất gọn gàng',
      'Bề mặt dập nổi hạt massage kích thích tuần hoàn lòng bàn chân',
      'Chân đế cao su nguyên khối chống trơn trượt trên sàn ướt',
      'Chịu tải trọng lên tới 150kg, không cong vênh nứt vỡ'
    ],
    specs: {
      brand: 'PineWoods Vietnam',
      origin: 'Việt Nam',
      material: 'Nhựa PP đúc nguyên khối siêu bền, đế TPE chống trượt',
      dimensions: '40cm x 22cm x 17.5cm',
      weight: '650g',
      warranty: '24 tháng chịu lực',
      model: 'PW-BTS02',
    },
    variants: {
      type: 'color',
      options: [
        { id: 'v-pure-white', name: 'Trắng Sứ Tinh Khôi' },
        { id: 'v-mint-fresh', name: 'Xanh Bạc Hà Pastel' },
        { id: 'v-nordic-grey', name: 'Xám Ghi Hiện Đại' }
      ]
    },
    reviews: [
      {
        id: 'r3',
        userName: 'Bác sĩ Lê Quang Huy',
        rating: 5,
        date: '2026-08-15',
        comment: 'Sản phẩm rất tốt về mặt y khoa tiêu hóa. Cả nhà mình dùng đều thấy cải thiện rõ rệt, nhựa rất chắc.',
        verified: true,
        variantSelected: 'Trắng Sứ Tinh Khôi',
        likes: 45
      }
    ]
  },
  {
    id: 'pw-03',
    name: 'Khay Trứng 2 Tầng Tự Động Lăn Thông Minh PineWoods Auto-Roll',
    slug: 'khay-trung-2-tang-tu-dong-lan-thong-minh-pinewoods',
    category: 'organizer',
    categoryName: 'Hộp & Khay sắp xếp',
    price: 135000,
    originalPrice: 195000,
    discountPercent: 31,
    rating: 4.8,
    reviewCount: 267,
    soldCount: 1450,
    inStock: true,
    stockCount: 94,
    isFlashSale: true,
    thumbnail: 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?q=80&w=800&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1516467508483-a7212febe31a?q=80&w=800&auto=format&fit=crop',
    ],
    shortDescription: 'Cơ chế rãnh nghiêng 7 độ tự động trượt trứng về phía trước theo nguyên lý FIFO (First In First Out), chứa tới 15 quả.',
    description: `Khay đựng trứng 2 tầng thông minh PineWoods giải quyết triệt để vấn đề trứng cũ bị lãng quên trong tủ lạnh. Nhờ thiết kế góc dốc 7 độ, mỗi khi bạn lấy 1 quả ở cửa trước, các quả trứng phía sau sẽ nhẹ nhàng tự lăn tới vị trí tiện lấy nhất.

Thiết kế thon dài tiết kiệm chiều sâu cánh tủ lạnh hoặc các ngăn hẹp, trong suốt sang trọng dễ kiểm tra số lượng trứng còn lại.`,
    features: [
      'Cơ chế trọng lực trượt tự động siêu mượt, bảo vệ vỏ trứng không nứt',
      'Sức chứa tối đa 14-15 quả trứng gà/vịt các kích cỡ',
      'Thiết kế dạng thanh đứng thanh mảnh, tiết kiệm 70% diện tích tủ lạnh',
      'Nhựa PET trong suốt quang học cao cấp không ố màu',
      'Có gờ chặn an toàn phía trước chống rơi rớt'
    ],
    specs: {
      brand: 'PineWoods Vietnam',
      origin: 'Việt Nam',
      material: 'Nhựa PET quang học cao cấp không chứa BPA',
      dimensions: '36cm x 8.6cm x 10.4cm',
      weight: '310g',
      warranty: '12 tháng',
      model: 'PW-EGG03',
    },
    variants: {
      type: 'color',
      options: [
        { id: 'v-transparent', name: 'Trong Suốt Trong Vắt' },
        { id: 'v-amber', name: 'Hổ Phách Trầm Ấm' },
        { id: 'v-emerald', name: 'Xanh Ngọc Lục Bảo' }
      ]
    },
    reviews: [
      {
        id: 'r4',
        userName: 'Phạm Thu Trang',
        rating: 5,
        date: '2026-08-20',
        comment: 'Tủ lạnh gọn gàng hẳn luôn, trứng lăn êm ru không lo vỡ. Mua 2 cái để 2 bên cánh cửa vừa khít đẹp.',
        verified: true,
        variantSelected: 'Trong Suốt Trong Vắt',
        likes: 21
      }
    ]
  },
  {
    id: 'pw-04',
    name: 'Hộp Đựng Mỹ Phẩm & Đồ Trang Điểm Acrylic Chia Ngăn PineWoods Luxury',
    slug: 'hop-dung-my-pham-acrylic-chia-ngan-pinewoods',
    category: 'organizer',
    categoryName: 'Hộp & Khay sắp xếp',
    price: 245000,
    originalPrice: 380000,
    discountPercent: 36,
    rating: 5.0,
    reviewCount: 312,
    soldCount: 980,
    inStock: true,
    stockCount: 45,
    isBestSeller: true,
    thumbnail: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=800&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=800&auto=format&fit=crop',
    ],
    shortDescription: 'Chất liệu Acrylic trong suốt dày 3mm chống trầy, phân chia ngăn son môi, cọ phấn, serum và đồ trang sức cực tinh tế.',
    description: `Hộp đựng mỹ phẩm Acrylic đa tầng PineWoods mang đến diện mạo sang trọng và gọn gàng tuyệt đối cho bàn trang điểm của bạn.

Được làm từ Acrylic nhập khẩu có độ truyền sáng cao 98%, chống bám bụi bẩn, dễ vệ sinh lau chùi. Thiết kế ngăn kéo trượt êm cùng các ô chia chuyên dụng cho son, cọ, nước hoa và kem dưỡng.`,
    features: [
      'Acrylic đúc nguyên khối dày 3mm cứng cáp, trong suốt như pha lê',
      'Ngăn kéo lót nhung êm ái chống trầy xước phụ kiện trang sức',
      '16 ô cắm son và cọ trang điểm độc lập ngăn nắp',
      'Chống ẩm mốc, chống nước 100%, dùng được cả trong nhà tắm'
    ],
    specs: {
      brand: 'PineWoods Vietnam',
      origin: 'Việt Nam',
      material: 'Acrylic cao cấp (High Clarity PMMA)',
      dimensions: '24cm x 15cm x 19cm',
      weight: '850g',
      warranty: '12 tháng',
      model: 'PW-ORG04',
    },
    variants: {
      type: 'model',
      options: [
        { id: 'v-2-drawers', name: 'Bản 2 Tầng Kèm Khay Son' },
        { id: 'v-3-drawers', name: 'Bản 3 Tầng Siêu Dung Tích', priceModifier: 60000 }
      ]
    },
    reviews: [
      {
        id: 'r5',
        userName: 'Vũ Thảo Vy',
        rating: 5,
        date: '2026-08-10',
        comment: 'Acrylic cực dày dặn, nhìn như pha lê luôn á. Bàn trang điểm mình gọn hẳn một góc, rất đáng tiền!',
        verified: true,
        likes: 31
      }
    ]
  },
  {
    id: 'pw-05',
    name: 'Máy Làm Sữa Hạt Mini Đa Năng PineWoods NutriPro 800ml',
    slug: 'may-lam-sua-hat-mini-da-nang-pinewoods-nutripro',
    category: 'smart-appliances',
    categoryName: 'Thiết bị điện gia dụng',
    price: 699000,
    originalPrice: 1150000,
    discountPercent: 39,
    rating: 4.9,
    reviewCount: 520,
    soldCount: 3100,
    inStock: true,
    stockCount: 60,
    isBestSeller: true,
    isFlashSale: true,
    thumbnail: 'https://images.unsplash.com/photo-1570222094114-d054a817e56b?q=80&w=800&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1570222094114-d054a817e56b?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1589733955941-5eeaf752f6dd?q=80&w=800&auto=format&fit=crop',
    ],
    shortDescription: '8 chế độ nấu tự động: Sữa hạt không cần lọc, cháo mịn ăn dặm, sinh tố, trà dưỡng nhan, tự động vệ sinh nhiệt độ cao.',
    description: `Máy làm sữa hạt mini PineWoods NutriPro là trợ thủ đắc lực cho lối sống Healthy hiện đại. Với lưỡi dao 8 cánh Inox 304 sắc bén cùng động cơ xoay 24.000 vòng/phút, máy xay nhuyễn mịn mọi loại hạt dinh dưỡng mà không cần ngâm trước hay lọc bã.

Đặc biệt có chế độ hẹn giờ thông minh 12 tiếng và chức năng tự động làm sạch khử khuẩn bằng hơi nước tiện lợi.`,
    features: [
      'Dao cắt 8 lá Inox 304 đa tầng xay nhuyễn mịn màng không gợn cặn',
      '8 menu chức năng cảm ứng một chạm tiếng Việt trực quan',
      'Ruột máy Inox 304 nguyên khối an toàn thực phẩm, chống dính đáy',
      'Cách âm đa lớp, vận hành êm ái dưới 55dB không gây ồn',
      'Hẹn giờ thông minh 12h, có sữa hạt ấm nóng sẵn sàng mỗi sáng'
    ],
    specs: {
      brand: 'PineWoods Vietnam',
      origin: 'Việt Nam',
      material: 'Vỏ PP chống bỏng, cối trong Inox 304 cao cấp',
      dimensions: '18cm x 14cm x 27cm',
      weight: '1.4kg',
      warranty: '18 tháng chính hãng (Lỗi 1 đổi 1)',
      model: 'PW-SM800',
    },
    variants: {
      type: 'color',
      options: [
        { id: 'v-cream', name: 'Kem Sữa Pastel' },
        { id: 'v-avocado', name: 'Xanh Bơ Matcha' },
        { id: 'v-lavender', name: 'Tím Khói Sang Trọng' }
      ]
    },
    reviews: [
      {
        id: 'r6',
        userName: 'Đặng Ngọc Ánh',
        rating: 5,
        date: '2026-08-21',
        comment: 'Sữa nấu ra béo ngậy, mịn mượt không cần lọc rây lại luôn. Máy chạy rất êm, nút cảm ứng nhạy.',
        verified: true,
        variantSelected: 'Kem Sữa Pastel',
        likes: 64
      }
    ]
  },
  {
    id: 'pw-06',
    name: 'Máy Xay Tỏi Ớt & Thịt Cầm Tay Sạc Điện Không Dây PineWoods Mini',
    slug: 'may-xay-toi-ot-thit-cam-tay-pinewoods-mini',
    category: 'kitchen',
    categoryName: 'Nhà bếp thông minh',
    price: 129000,
    originalPrice: 210000,
    discountPercent: 39,
    rating: 4.8,
    reviewCount: 380,
    soldCount: 2900,
    inStock: true,
    stockCount: 140,
    isBestSeller: true,
    thumbnail: 'https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=800&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1589733955941-5eeaf752f6dd?q=80&w=800&auto=format&fit=crop',
    ],
    shortDescription: 'Sạc Type-C tiện lợi, xay tỏi ớt, hành, gừng, thịt băm, thức ăn dặm cho bé chỉ trong 6 giây.',
    description: `Máy xay cầm tay sạc điện PineWoods giúp bạn giải phóng đôi tay khỏi cay mắt khi băm tỏi ớt hay mùi hôi bám vào tay.

Trang bị lưỡi dao 3 tầng bằng thép không gỉ cùng pin dung lượng cao 1200mAh, 1 lần sạc đầy có thể sử dụng tới hơn 35 lần xay. Cối xay dung tích 250ml vừa vặn cho bữa ăn gia đình.`,
    features: [
      'Xay nhuyễn tỏi ớt, thịt băm, nấm gia vị chỉ trong 5-8 giây',
      'Cổng sạc Type-C hiện đại, pin lithium dùng bền bỉ cả tháng',
      'Chống nước IPX6 toàn thân, rửa trực tiếp dưới vòi nước an toàn',
      'Khóa an toàn từ tính thông minh, chỉ hoạt động khi lắp khớp nắp'
    ],
    specs: {
      brand: 'PineWoods Vietnam',
      origin: 'Việt Nam',
      material: 'Nhựa ABS + Cối nhựa PC chịu lực + Lưỡi thép không gỉ 304',
      dimensions: '9cm x 9cm x 13cm',
      weight: '280g',
      warranty: '12 tháng',
      model: 'PW-CHOP250',
    },
    variants: {
      type: 'capacity',
      options: [
        { id: 'v-250ml', name: 'Cối 250ml Tiêu Chuẩn (Dao 3 Lưỡi)' },
        { id: 'v-350ml', name: 'Cối 350ml Nâng Cấp (Kèm Cối Phụ)', priceModifier: 35000 }
      ]
    },
    reviews: [
      {
        id: 'r7',
        userName: 'Lê Thanh Bình',
        rating: 5,
        date: '2026-08-16',
        comment: 'Tiện dã man luôn, từ ngày có máy này không phải cặm cụi băm tỏi ớt cay mắt nữa. Pin cực trâu.',
        verified: true,
        likes: 19
      }
    ]
  },
  {
    id: 'pw-07',
    name: 'Hộp Đựng Khăn Giấy Rút Đa Năng Kèm Khay Đựng Điện Thoại PineWoods Nordic',
    slug: 'hop-dung-khan-giay-rut-da-nang-pinewoods',
    category: 'organizer',
    categoryName: 'Hộp & Khay sắp xếp',
    price: 115000,
    originalPrice: 180000,
    discountPercent: 36,
    rating: 4.8,
    reviewCount: 195,
    soldCount: 1120,
    inStock: true,
    stockCount: 88,
    thumbnail: 'https://images.unsplash.com/photo-1616046229478-9901c5536a45?q=80&w=800&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1616046229478-9901c5536a45?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=800&auto=format&fit=crop',
    ],
    shortDescription: 'Kết hợp hộp khăn giấy, khay để điện thoại xem phim rảnh tay và ngăn đựng điều khiển, bút, mắt kính gọn gàng.',
    description: `Hộp khăn giấy đa năng PineWoods mang phong cách Bắc Âu tối giản, vừa là hộp rút giấy tiện lợi, vừa là khay phân chia đồ đạc trên bàn trà phòng khách hay bàn làm việc.

Miệng rút giấy rộng bo tròn trơn tru không lo rách giấy, nắp đậy vân gỗ ấm cúng tạo điểm nhấn tinh tế cho không gian sống.`,
    features: [
      'Thiết kế 3 trong 1: Khăn giấy + Giá đỡ điện thoại + Khay phụ kiện',
      'Nắp gỗ thông ép tự nhiên sang trọng, dễ mở để thay lõi giấy',
      'Khe rút giấy bo góc chống kẹt rách',
      'Đế có chân đệm mút cao su chống trượt'
    ],
    specs: {
      brand: 'PineWoods Vietnam',
      origin: 'Việt Nam',
      material: 'Nhựa ABS dẻo dai + Nắp gỗ tre tự nhiên xử lý chống ẩm',
      dimensions: '21cm x 16cm x 12cm',
      weight: '360g',
      warranty: '6 tháng',
      model: 'PW-TIS07',
    },
    variants: {
      type: 'color',
      options: [
        { id: 'v-white-wood', name: 'Trắng Phối Gỗ Tự Nhiên' },
        { id: 'v-grey-wood', name: 'Xám Khói Phối Gỗ' },
        { id: 'v-sage-wood', name: 'Xanh Xám Phối Gỗ' }
      ]
    },
    reviews: [
      {
        id: 'r8',
        userName: 'Trịnh Hoài Nam',
        rating: 5,
        date: '2026-08-05',
        comment: 'Để bàn làm việc rất xinh, để vừa iphone với 2 cái remote máy lạnh và tivi. Nắp gỗ thơm nhẹ.',
        verified: true,
        likes: 15
      }
    ]
  },
  {
    id: 'pw-08',
    name: 'Kệ Treo Tường Phòng Tắm Không Cần Khoan Chịu Lực PineWoods MaxHold',
    slug: 'ke-treo-tuong-phong-tam-khong-can-khoan-pinewoods',
    category: 'bathroom',
    categoryName: 'Tiện ích phòng tắm',
    price: 149000,
    originalPrice: 230000,
    discountPercent: 35,
    rating: 4.9,
    reviewCount: 310,
    soldCount: 1670,
    inStock: true,
    stockCount: 75,
    isBestSeller: true,
    thumbnail: 'https://images.unsplash.com/photo-1584622781564-1d987f7333c1?q=80&w=800&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1584622781564-1d987f7333c1?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1620626011761-996317b8d101?q=80&w=800&auto=format&fit=crop',
    ],
    shortDescription: 'Miếng dán cường lực chống nước chịu tải 15kg không cần khoan tường, nhôm anode chống gỉ sét trọn đời.',
    description: `Kệ nhà tắm PineWoods MaxHold giúp tối ưu hóa không gian phòng tắm mà không cần đục lỗ làm hỏng gạch ốp tường.

Sử dụng keo dán công nghệ polymer siêu dính chịu ẩm tốt trong môi trường nước nóng, kết hợp hợp kim nhôm hàng không phủ sơn tĩnh điện nano chống bám cặn vôi và gỉ sét tuyệt đối.`,
    features: [
      'Keo dán siêu cường lực chịu tải lên đến 15kg không bong tróc',
      'Hợp kim nhôm Space Aluminum 6 lớp chống rỉ sét vĩnh viễn',
      'Đáy kệ dập rãnh thoát nước nhanh, giữ đồ dùng luôn khô ráo',
      'Tích hợp 4 móc treo bông tắm, dao cạo râu và thanh vắt khăn'
    ],
    specs: {
      brand: 'PineWoods Vietnam',
      origin: 'Việt Nam',
      material: 'Nhôm hàng không sơn tĩnh điện Nano + Keo dán Epoxy',
      dimensions: '30cm x 13cm x 5.5cm',
      weight: '410g',
      warranty: '24 tháng chống rỉ',
      model: 'PW-BATH08',
    },
    variants: {
      type: 'color',
      options: [
        { id: 'v-black-matte', name: 'Đen Mờ Sang Trọng (Matte Black)' },
        { id: 'v-silver-brush', name: 'Bạc Xước Ánh Kim' },
        { id: 'v-grey-gun', name: 'Xám Nòng Súng Hiện Đại' }
      ]
    },
    reviews: [
      {
        id: 'r9',
        userName: 'Nguyễn Văn Đạt',
        rating: 5,
        date: '2026-08-19',
        comment: 'Dán lên gạch men chắc nịch luôn, để 4 chai dầu gội sữa tắm to đùng không hề lung lay. Rất ưng ý.',
        verified: true,
        likes: 27
      }
    ]
  },
  {
    id: 'pw-09',
    name: 'Thùng Rác Cảm Ứng Thông Minh Tự Động PineWoods SensorBin 15L',
    slug: 'thung-rac-cam-ung-thong-minh-pinewoods-15l',
    category: 'smart-appliances',
    categoryName: 'Thiết bị điện gia dụng',
    price: 389000,
    originalPrice: 590000,
    discountPercent: 34,
    rating: 4.8,
    reviewCount: 220,
    soldCount: 890,
    inStock: true,
    stockCount: 40,
    isFlashSale: true,
    thumbnail: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?q=80&w=800&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1584622781564-1d987f7333c1?q=80&w=800&auto=format&fit=crop',
    ],
    shortDescription: 'Cảm biến hồng ngoại 0.3s không cần chạm tay, nắp đậy khép kín chống bay mùi hôi 100%, pin sạc 3 tháng.',
    description: `Thùng rác thông minh PineWoods bảo vệ cả gia đình khỏi vi khuẩn nhờ tính năng mở nắp tự động khi đưa tay hoặc gập gối cách 25cm.

Đặc biệt có gioăng silicon cao cấp khóa kín mùi thức ăn thừa, chống gián bọ xâm nhập, thích hợp đặt tại phòng khách, phòng ngủ hoặc nhà bếp.`,
    features: [
      'Cảm biến radar & hồng ngoại kép phản hồi nhanh trong 0.3 giây',
      '3 chế độ mở nắp: Vẫy tay, gập gối hoặc chạm nhẹ thân thùng',
      'Vòng đệm kín khít ngăn mùi tuyệt đối',
      'Tích hợp ngăn cài túi rác ẩn bên trong giữ thẩm mỹ cao'
    ],
    specs: {
      brand: 'PineWoods Vietnam',
      origin: 'Việt Nam',
      material: 'Nhựa ABS + PP chống bám vân tay',
      dimensions: '26cm x 18.5cm x 33cm (Dung tích 15 Lít)',
      weight: '1.2kg',
      warranty: '12 tháng',
      model: 'PW-BIN15',
    },
    variants: {
      type: 'color',
      options: [
        { id: 'v-white-gold', name: 'Trắng Viền Gold Sang Trọng' },
        { id: 'v-grey-matte', name: 'Xám Đậm Tối Giản' }
      ]
    },
    reviews: [
      {
        id: 'r10',
        userName: 'Lâm Yến Nhi',
        rating: 5,
        date: '2026-08-14',
        comment: 'Cảm biến nhạy lắm, nắp đóng mở êm ru không nghe tiếng động gì. Đặt phòng ngủ nhìn rất sang.',
        verified: true,
        likes: 18
      }
    ]
  },
  {
    id: 'pw-10',
    name: 'Kệ Gia Vị Xoay 360 Độ Nhà Bếp Đa Năng PineWoods SpinRack',
    slug: 'ke-gia-vi-xoay-360-do-pinewoods-spinrack',
    category: 'kitchen',
    categoryName: 'Nhà bếp thông minh',
    price: 215000,
    originalPrice: 320000,
    discountPercent: 33,
    rating: 4.9,
    reviewCount: 175,
    soldCount: 760,
    inStock: true,
    stockCount: 52,
    thumbnail: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=800&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?q=80&w=800&auto=format&fit=crop',
    ],
    shortDescription: 'Mâm xoay bi thép trơn tru 360 độ, dễ dàng lấy chai lọ gia vị ở góc khuất tủ bếp mà không cần với tay.',
    description: `Kệ xoay gia vị PineWoods giải quyết tình trạng lộn xộn của hàng chục lọ gia vị, dầu ăn trong góc bếp.

Chỉ cần một cú xoay nhẹ là chai lọ sâu bên trong tự động di chuyển ra phía trước. Thành cao 5cm ngăn ngừa rơi vỡ khi xoay nhanh, bề mặt có vân kim cương ma sát bám dính đáy chai lọ.`,
    features: [
      'Ổ trục bi thép carbon xoay siêu êm ái 360 độ không kẹt rít',
      'Thành viền nâng cao 5cm an toàn chống rơi đổ khi xoay',
      'Chất liệu nhựa PET dày dặn chịu lực tới 10kg gia vị',
      'Đa năng: Dùng đựng gia vị, mỹ phẩm bàn phấn, nước hoa'
    ],
    specs: {
      brand: 'PineWoods Vietnam',
      origin: 'Việt Nam',
      material: 'Nhựa PET dày + Ổ bi thép chịu tải',
      dimensions: 'Đường kính 28cm x Cao 9cm',
      weight: '520g',
      warranty: '12 tháng',
      model: 'PW-SPIN10',
    },
    variants: {
      type: 'model',
      options: [
        { id: 'v-single-tier', name: 'Bản 1 Tầng (Đường kính 28cm)' },
        { id: 'v-double-tier', name: 'Bản 2 Tầng Siêu Chứa (Cao 32cm)', priceModifier: 75000 }
      ]
    },
    reviews: [
      {
        id: 'r11',
        userName: 'Bùi Thu Hà',
        rating: 5,
        date: '2026-08-08',
        comment: 'Kệ xoay mượt ơi là mượt, lấy nước mắm hay dầu ăn ở góc tủ bếp giờ nhanh gọn cực kì.',
        verified: true,
        likes: 14
      }
    ]
  },
  {
    id: 'pw-11',
    name: 'Bộ 4 Hộp Bảo Quản Thực Phẩm Kín Khí Silicon PineWoods FreshSeal',
    slug: 'bo-hop-bao-quan-thuc-pham-kin-khi-pinewoods',
    category: 'organizer',
    categoryName: 'Hộp & Khay sắp xếp',
    price: 260000,
    originalPrice: 390000,
    discountPercent: 33,
    rating: 5.0,
    reviewCount: 140,
    soldCount: 650,
    inStock: true,
    stockCount: 65,
    thumbnail: 'https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=800&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?q=80&w=800&auto=format&fit=crop',
    ],
    shortDescription: 'Khóa gài 4 cạnh kèm gioăng silicon hút chân không kín khí, giữ rau củ và hạt khô tươi ngon gấp 3 lần.',
    description: `Bộ hộp trữ thực phẩm cao cấp PineWoods FreshSeal giúp bảo quản ngũ cốc, các loại hạt, bánh quy và thực phẩm tươi sống luôn giòn rụm và không bị ẩm mốc hay côn trùng xâm nhập.

Chất liệu nhựa AS trong suốt không ố vàng, có thể xếp chồng lên nhau gọn gàng tiết kiệm diện tích gian bếp.`,
    features: [
      'Gioăng silicon kép đóng kín 100% chống rò rỉ chất lỏng',
      'Chịu nhiệt từ -20°C đến 100°C, dùng an toàn trong tủ đông & lò vi sóng (mở nắp)',
      'Thiết kế rãnh nắp khớp đáy giúp xếp chồng cao vững chắc',
      'Nhựa không chứa BPA an toàn tuyệt đối cho thực phẩm'
    ],
    specs: {
      brand: 'PineWoods Vietnam',
      origin: 'Việt Nam',
      material: 'Nhựa AS cao cấp + Gioăng Silicon kháng khuẩn',
      dimensions: 'Bộ 4 hộp: 460ml, 700ml, 1300ml, 1800ml',
      weight: '900g',
      warranty: '12 tháng',
      model: 'PW-SEAL04',
    },
    variants: {
      type: 'color',
      options: [
        { id: 'v-black-seal', name: 'Nắp Đen Khóa Trắng Sang Trọng' },
        { id: 'v-white-seal', name: 'Nắp Trắng Tinh Tế' }
      ]
    },
    reviews: [
      {
        id: 'r12',
        userName: 'Trần Mỹ Dung',
        rating: 5,
        date: '2026-08-17',
        comment: 'Đựng hạt điều với ngũ cốc kín khí giòn tan mãi. Hộp trong veo nhìn như thủy tinh mà nhẹ bền.',
        verified: true,
        likes: 11
      }
    ]
  },
  {
    id: 'pw-12',
    name: 'Bình Giữ Nhiệt Hiển Thị Nhiệt Độ LED Thông Minh PineWoods ThermoPro 500ml',
    slug: 'binh-giu-nhiet-hien-thi-nhiet-do-led-pinewoods',
    category: 'kitchen',
    categoryName: 'Nhà bếp thông minh',
    price: 179000,
    originalPrice: 280000,
    discountPercent: 36,
    rating: 4.9,
    reviewCount: 290,
    soldCount: 1380,
    inStock: true,
    stockCount: 110,
    thumbnail: 'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?q=80&w=800&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=800&auto=format&fit=crop',
    ],
    shortDescription: 'Màn hình cảm ứng LED trên nắp báo nhiệt độ nước tức thì, giữ nóng 12h và giữ lạnh 24h với ruột Inox 316 y tế.',
    description: `Bình giữ nhiệt thông minh PineWoods ThermoPro sở hữu cảm biến nhiệt độ nhạy bén, chỉ cần chạm nhẹ vào nắp bình là biết ngay độ nóng của nước bên trong, tránh nguy cơ bỏng miệng.

Ruột bình đúc từ Inox 316 y tế cao cấp nhất (vượt trội hơn Inox 304), chống oxy hóa axit từ cà phê, nước chanh hay trà thảo mộc.`,
    features: [
      'Màn hình cảm ứng LED không cần sạc (pin tuổi thọ 50.000 lần chạm)',
      'Lõi Inox 316 cao cấp giữ nhiệt 6 lớp chân không',
      'Giữ nóng trên 65°C trong 12h, giữ lạnh dưới 8°C trong 24h',
      'Kèm lõi lọc trà Inox 304 tháo rời tiện lợi',
      'Sơn tĩnh điện nhám mịn cầm êm tay chống trầy'
    ],
    specs: {
      brand: 'PineWoods Vietnam',
      origin: 'Việt Nam',
      material: 'Lõi Inox 316 y tế + Nắp cảm ứng LED + Vỏ Inox 304 phủ sơn tĩnh điện',
      dimensions: 'Đường kính 6.5cm x Cao 22.5cm (500ml)',
      weight: '320g',
      warranty: '12 tháng giữ nhiệt',
      model: 'PW-THERM500',
    },
    variants: {
      type: 'color',
      options: [
        { id: 'v-matte-black', name: 'Đen Huyền Bí (Matte Black)' },
        { id: 'v-navy-blue', name: 'Xanh Navy Lịch Lãm' },
        { id: 'v-pearl-white', name: 'Trắng Ngọc Trai' },
        { id: 'v-rose-gold', name: 'Hồng Ánh Kim' }
      ]
    },
    reviews: [
      {
        id: 'r13',
        userName: 'Hoàng Minh Quân',
        rating: 5,
        date: '2026-08-22',
        comment: 'Giữ đá từ sáng tới tối vẫn còn nguyên, nắp chạm hiển thị độ C rất xịn sò. Mình đem đi làm hàng ngày.',
        verified: true,
        variantSelected: 'Đen Huyền Bí (Matte Black)',
        likes: 22
      }
    ]
  }
];

export const INITIAL_ORDERS: import('../types').Order[] = [
  {
    id: 'ord-demo-1',
    orderCode: 'PW-89241',
    createdAt: '2026-08-24 14:30',
    customer: {
      fullName: 'Nguyễn Văn Hùng',
      phone: '0912345678',
      email: 'hung.nguyen@gmail.com',
      province: 'Thành phố Hà Nội',
      district: 'Quận Cầu Giấy',
      ward: 'Phường Dịch Vọng Hậu',
      streetAddress: 'Số 18 Ngõ 86 Duy Tân',
      note: 'Giao giờ hành chính giúp mình nhé'
    },
    items: [
      {
        productId: 'pw-01',
        productName: 'Rổ Đa Năng Kèm Chậu Rửa Tiện Lợi PineWoods',
        thumbnail: 'https://images.unsplash.com/photo-1590794056226-79ef3a8147e1?q=80&w=800&auto=format&fit=crop',
        price: 189000,
        quantity: 1,
        variantName: 'Trắng Phối Xanh Matcha'
      },
      {
        productId: 'pw-03',
        productName: 'Khay Trứng 2 Tầng Tự Động Lăn Thông Minh PineWoods Auto-Roll',
        thumbnail: 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?q=80&w=800&auto=format&fit=crop',
        price: 135000,
        quantity: 2,
        variantName: 'Trong Suốt Trong Vắt'
      }
    ],
    subtotal: 459000,
    shippingFee: 0,
    discountAmount: 45900,
    voucherCode: 'PINEWOODS10',
    totalAmount: 413100,
    paymentMethod: 'vietqr',
    paymentStatus: 'paid',
    orderStatus: 'shipping',
    estimatedDelivery: '25/08/2026',
    timeline: [
      {
        status: 'pending',
        title: 'Đã đặt hàng thành công',
        time: '14:30 - 24/08/2026',
        completed: true,
        description: 'Đơn hàng đã được tạo trên hệ thống PineWoods'
      },
      {
        status: 'confirmed',
        title: 'Đã xác nhận & Thanh toán VietQR',
        time: '14:35 - 24/08/2026',
        completed: true,
        description: 'Thanh toán thành công qua mã QR MBBank'
      },
      {
        status: 'packing',
        title: 'Đang đóng gói tại kho Ocean Park',
        time: '15:20 - 24/08/2026',
        completed: true,
        description: 'Kiểm tra kỹ thuật & đóng hộp bảo vệ chống sốc'
      },
      {
        status: 'shipping',
        title: 'Đang giao hàng',
        time: '17:00 - 24/08/2026',
        completed: true,
        description: 'Shipper GHTK đang trên đường phát tới địa chỉ'
      },
      {
        status: 'delivered',
        title: 'Giao hàng thành công & Đồng kiểm',
        time: 'Dự kiến 25/08/2026',
        completed: false,
        description: 'Khách hàng kiểm tra hàng trước khi nhận'
      }
    ]
  }
];

export const VIETNAMESE_PROVINCES = [
  'Thành phố Hà Nội',
  'Thành phố Hồ Chí Minh',
  'Tỉnh Hưng Yên',
  'Tỉnh Bình Dương',
  'Tỉnh Đồng Nai',
  'Thành phố Đà Nẵng',
  'Thành phố Hải Phòng',
  'Thành phố Cần Thơ',
  'Tỉnh Bắc Ninh',
  'Tỉnh Quảng Ninh',
  'Tỉnh Hải Dương',
  'Tỉnh Thái Nguyên',
  'Tỉnh Lâm Đồng',
  'Tỉnh Khánh Hòa',
  'Tỉnh Vũng Tàu'
];
