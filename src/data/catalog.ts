export type CategoryId =
  | "phim-cach-nhiet"
  | "den-tang-sang"
  | "man-hinh-android"
  | "camera-hanh-trinh"
  | "android-box"
  | "am-thanh-o-to"
  | "phu-kien";

export type VisualStyle =
  | "film"
  | "biled"
  | "screen"
  | "dashcam"
  | "box"
  | "audio"
  | "accessory"
  | "ppf";

export interface CategoryMeta {
  id: CategoryId;
  name: string;
  shortName: string;
  tagline: string;
  promoTitle: string;
  promoHighlight: string;
  brands: string[];
  visual: VisualStyle;
}

export interface Product {
  slug: string;
  name: string;
  category: CategoryId;
  brand: string;
  price: number | null; // null => Liên hệ
  priceLabel: string;
  warranty: string;
  promoTag: string;
  featured?: boolean;
  visual: VisualStyle;
  photo?: string;
  shortDesc: string;
  specs: { label: string; value: string }[];
  highlights: string[];
}

export interface ServicePackage {
  slug: string;
  title: string;
  subtitle: string;
  badge: string;
  priceFrom: string;
  duration: string;
  image: string;
  visual: VisualStyle;
  description: string;
  steps: string[];
}

export interface CompletedProject {
  slug: string;
  title: string;
  carModel: string;
  categoryTag: string;
  dateLabel: string;
  image: string;
  summary: string;
  upgrades: string[];
}

export interface ArticleItem {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  image: string;
  excerpt: string;
  content: string[];
}

export const CATEGORIES: CategoryMeta[] = [
  {
    id: "phim-cach-nhiet",
    name: "Phim cách nhiệt",
    shortName: "Phim cách nhiệt",
    tagline: "Chống nóng nắng gió Phan Rang • Cản 99% tia UV",
    promoTitle: "PHIM CÁCH NHIỆT CHÍNH HÃNG",
    promoHighlight: "3M Crystalline & LLumar USA — Bảo hành điện tử 10 năm",
    brands: ["3M", "LLumar", "NTECH"],
    visual: "film",
  },
  {
    id: "den-tang-sang",
    name: "Đèn Tăng Sáng",
    shortName: "Độ đèn tăng sáng",
    tagline: "Bi-LED • Bi Laser • Bi Gầm cắt sáng chuẩn zin",
    promoTitle: "NÂNG CẤP ÁNH SÁNG AN TOÀN",
    promoHighlight: "X-Light • GTR • Titan • Henvvei — Lắp đặt giắc zin không cắt trích",
    brands: ["X-LIGHT", "TITAN", "GTR", "NAOEVO", "HENVVEI"],
    visual: "biled",
  },
  {
    id: "man-hinh-android",
    name: "Màn hình Android",
    shortName: "Màn hình Android",
    tagline: "Tích hợp Camera 360 • Dẫn đường Vietmap • Ra lệnh giọng nói",
    promoTitle: "MÀN HÌNH ANDROID THÔNG MINH",
    promoHighlight: "Bravigo • ICAR • Zestech • GBA VF3 — Bảo hành chính hãng 24 tháng",
    brands: ["BRAVIGO", "ICAR", "ZESTECH", "GBA", "WINCA"],
    visual: "screen",
  },
  {
    id: "camera-hanh-trinh",
    name: "Camera hành trình",
    shortName: "Camera hành trình",
    tagline: "Ghi hình 4K siêu nét • Cảnh báo giao thông ADAS",
    promoTitle: "CAMERA HÀNH TRÌNH 4K & CẢNH BÁO",
    promoHighlight: "Vietmap • 70mai • Utour — Tặng thẻ nhớ tốc độ cao & đi dây giấu kín",
    brands: ["VIETMAP", "70mai", "ICAR"],
    visual: "dashcam",
  },
  {
    id: "android-box",
    name: "Android Box",
    shortName: "Android Box",
    tagline: "Giữ màn zin • Biến CarPlay thành Android mượt mà",
    promoTitle: "ANDROID BOX CARPLAY CẮM GIẮC ZIN",
    promoHighlight: "Vietmap • Zestech • ICAR — Cài đặt 30 giây, giữ nguyên bảo hành hãng",
    brands: ["VIETMAP", "ZESTECH", "ICAR", "BRAVIGO"],
    visual: "box",
  },
  {
    id: "am-thanh-o-to",
    name: "Âm thanh ô tô",
    shortName: "Âm thanh & Cách âm",
    tagline: "Loa phân tần Hi-Res • Sub điện gầm ghế • Căn chỉnh DSP",
    promoTitle: "WORKSHOP CAR AUDIO CHUYÊN NGHIỆP",
    promoHighlight: "Focal France • Helix Germany • Maestro — Trải nghiệm phòng nghe tại xưởng",
    brands: ["FOCAL", "HELIX", "MAESTRO", "ZESTECH"],
    visual: "audio",
  },
  {
    id: "phu-kien",
    name: "Phụ kiện & Detailing",
    shortName: "Phụ kiện & Đồ chơi",
    tagline: "TPMS ICAR • Đồ chơi VinFast VF3 • Mâm Lenso • Voltronic",
    promoTitle: "PHỤ KIỆN CÔNG NGHỆ & CHĂM SÓC XE",
    promoHighlight: "Cảm biến áp suất lốp • Cốp điện • PPF • Voltronic Germany",
    brands: ["ICAR", "VOLTRONIC", "LENSO", "1997 STUDIO"],
    visual: "accessory",
  },
];

export function formatVnd(price: number | null): string {
  if (price === null) return "Liên hệ báo giá";
  return `${price.toLocaleString("vi-VN")}đ`;
}

export const PRODUCTS: Product[] = [
  // 1. PHIM CÁCH NHIỆT
  {
    slug: "phim-cach-nhiet-3m-crystalline-cr-blk",
    name: "Phim Cách Nhiệt 3M Crystalline CR BLK (Full Xe)",
    category: "phim-cach-nhiet",
    brand: "3M",
    price: 14800000,
    priceLabel: "14.800.000đ",
    warranty: "Bảo hành điện tử 10 năm",
    promoTag: "Best-seller chống nóng",
    featured: true,
    visual: "film",
    photo: "/images/service-ppf.jpg",
    shortDesc:
      "Dòng phim quang học 200 lớp phi kim loại cao cấp nhất từ 3M Mỹ. Không cản sóng GPS/ePass, loại bỏ 99.9% tia UV và ngăn chói ban đêm.",
    specs: [
      { label: "Thương hiệu", value: "3M (USA)" },
      { label: "Tổng cản năng lượng (TSER)", value: "Lên đến 64%" },
      { label: "Cản tia hồng ngoại (IRR)", value: "97% – 99%" },
      { label: "Chống tia cực tím (UV)", value: "99.9%" },
      { label: "Bảo hành", value: "10 năm chính hãng 3M" },
    ],
    highlights: [
      "Công nghệ quang học đa lớp độc quyền không chứa kim loại",
      "Giảm rõ rệt nhiệt lượng khoang lái dưới nắng gắt Phan Rang",
      "Đo kiểm thông số trực tiếp bằng máy trước và sau khi dán",
    ],
  },
  {
    slug: "phim-cach-nhiet-llumar-usa-deluxe",
    name: "Phim Cách Nhiệt LLumar Made in USA (Gói Cao Cấp S70/S30)",
    category: "phim-cach-nhiet",
    brand: "LLumar",
    price: 11500000,
    priceLabel: "11.500.000đ",
    warranty: "Bảo hành 10 năm",
    promoTag: "Đại lý chính hãng LLumar",
    featured: true,
    visual: "film",
    shortDesc:
      "Phim cách nhiệt gốm Nano Ceramic nhập khẩu Mỹ với sắc kính sang trọng, độ trong suốt quang học vượt trội và độ bền màu vĩnh viễn.",
    specs: [
      { label: "Thương hiệu", value: "LLumar (Eastman USA)" },
      { label: "Công nghệ", value: "Nano Ceramic không phản gương" },
      { label: "Cản tia UV", value: "99.9%" },
      { label: "Bảo hành", value: "10 năm điện tử" },
    ],
    highlights: [
      "Tăng tính riêng tư cho kính sườn nhưng vẫn sáng rõ từ bên trong",
      "Không gây nhiễu sóng thẻ thu phí tự động & tín hiệu GPS",
      "Thi công trong phòng tiêu chuẩn hạn chế bụi mịn tại 1997 Detailing",
    ],
  },
  {
    slug: "phim-cach-nhiet-3m-ir-ceramic",
    name: "Phim Cách Nhiệt 3M Ceramic Hồng Ngoại IR Series",
    category: "phim-cach-nhiet",
    brand: "3M",
    price: 8900000,
    priceLabel: "8.900.000đ",
    warranty: "Bảo hành 10 năm",
    promoTag: "Tối ưu chi phí",
    visual: "film",
    shortDesc:
      "Gói phim 3M Ceramic chính hãng cân bằng giữa khả năng chống nóng sâu và mức đầu tư hợp lý cho xe gia đình & xe dịch vụ.",
    specs: [
      { label: "Thương hiệu", value: "3M" },
      { label: "Cản hồng ngoại", value: "Lên đến 90%" },
      { label: "Cản tia UV", value: "99%" },
      { label: "Áp dụng", value: "Sedan / SUV 4-7 chỗ" },
    ],
    highlights: [
      "Màu phim dịu mắt, giảm chói nắng chiều hiệu quả",
      "Bảo vệ da nội thất và taplo không bị nứt nẻ, bạc màu",
    ],
  },
  {
    slug: "phim-cach-nhiet-ntech-ceramic",
    name: "Phim Cách Nhiệt NTECH Phản Xạ Nhiệt Hàn Quốc",
    category: "phim-cach-nhiet",
    brand: "NTECH",
    price: 4500000,
    priceLabel: "4.500.000đ",
    warranty: "Bảo hành 10 năm",
    promoTag: "Phù hợp xe phổ thông & VF3",
    visual: "film",
    shortDesc:
      "Phim cách nhiệt NTECH nhập khẩu Hàn Quốc bền bỉ, mức giá dễ tiếp cận cho các dòng xe đô thị, hatchback và xe điện nhỏ.",
    specs: [
      { label: "Thương hiệu", value: "NTECH (Korea)" },
      { label: "Cản tia UV", value: "99%" },
      { label: "Bảo hành", value: "10 năm bong tróc, rạn nứt" },
    ],
    highlights: [
      "Giá thành kinh tế, phù hợp dán full xe cỡ nhỏ và xe chạy dịch vụ",
      "Thời gian thi công nhanh trong khoảng 90–120 phút",
    ],
  },

  // 2. ĐÈN TĂNG SÁNG
  {
    slug: "bi-led-x-light-x5-ultra",
    name: "Bi LED X-Light X5 Ultra – Siêu Phẩm Tăng Sáng 2025",
    category: "den-tang-sang",
    brand: "X-LIGHT",
    price: 11000000,
    priceLabel: "11.000.000đ",
    warranty: "Bảo hành 36 tháng",
    promoTag: "Công suất vượt trội",
    featured: true,
    visual: "biled",
    photo: "/images/product-biled.jpg",
    shortDesc:
      "Bi-LED kích thước 3 inch trang bị mắt trợ pha thế hệ mới, đường cắt Cos sắc gọn văn minh và khả năng chiếu xa bám đường ấn tượng.",
    specs: [
      { label: "Công suất", value: "Cos 65W / Pha 75W" },
      { label: "Nhiệt màu", value: "5200K – 5500K bám đường" },
      { label: "Kích thước lens", value: "3.0 Inch AR chống chói" },
      { label: "Bảo hành", value: "3 năm chính hãng" },
    ],
    highlights: [
      "Mặt cắt sáng ngang phẳng, không gây chói xe đi ngược chiều",
      "Hệ thống tản nhiệt đồng nguyên khối ổn định khi chạy đường dài",
      "Lắp đặt bằng pat chuyên dụng theo từng đời xe",
    ],
  },
  {
    slug: "bi-gam-x-light-f10-turbo-ver-2",
    name: "Bi Gầm X-Light F10 Turbo Ver 2 (3 Chế Độ Nhiệt Màu)",
    category: "den-tang-sang",
    brand: "X-LIGHT",
    price: 6000000,
    priceLabel: "6.000.000đ",
    warranty: "Bảo hành 24 tháng",
    promoTag: "Chống nước IP68",
    featured: true,
    visual: "biled",
    photo: "/images/hero-headlight.jpg",
    shortDesc:
      "Bi gầm 3.0 inch trang bị mắt trợ pha Turbo mạnh mẽ, hỗ trợ phá sương mù, đi mưa cực tốt và vẫn giữ zin chóa đèn pha.",
    specs: [
      { label: "Nhiệt màu", value: "3000K / 4300K / 5500K" },
      { label: "Chuẩn kháng nước", value: "IP68 chịu ngập" },
      { label: "Kích thước", value: "3.0 Inch (có bản 2.0 Inch)" },
    ],
    highlights: [
      "Bổ trợ vùng sáng ngay trước mũi xe cực kỳ dày và mịn",
      "Lắp vừa khít dưỡng gầm zin nhiều dòng SUV, bán tải và VF6/VF3",
    ],
  },
  {
    slug: "den-bi-gam-x-light-301-v2",
    name: "Đèn Bi Gầm X-Light 301 V2",
    category: "den-tang-sang",
    brand: "X-LIGHT",
    price: 4500000,
    priceLabel: "4.500.000đ",
    warranty: "Bảo hành 24 tháng",
    promoTag: "Quốc dân dễ lắp",
    visual: "biled",
    photo: "/images/product-biled.jpg",
    shortDesc:
      "Dòng bi gầm tối ưu hiệu năng/giá thành được nhiều chủ xe lựa chọn để cải thiện tầm nhìn ban đêm mà không cần đục khoét chóa chính.",
    specs: [
      { label: "Công suất", value: "35W – 45W" },
      { label: "Nhiệt màu", value: "4300K / 5500K" },
      { label: "Lắp đặt", value: "Cắm giắc zin chuẩn xe" },
    ],
    highlights: [
      "Tăng sáng gấp 3–4 lần đèn gầm halogen nguyên bản",
      "Thiết kế gọn nhẹ, lắp nhanh gọn trong 1.5 giờ",
    ],
  },
  {
    slug: "bong-led-x-light-s6-pro-v2",
    name: "Bóng LED Tăng Sáng X-Light S6 Pro V2 (Thay Zin)",
    category: "den-tang-sang",
    brand: "X-LIGHT",
    price: 2000000,
    priceLabel: "2.000.000đ",
    warranty: "Bảo hành 24 tháng",
    promoTag: "Thay bóng 15 phút",
    visual: "biled",
    photo: "/images/product-biled.jpg",
    shortDesc:
      "Giải pháp nâng cấp ánh sáng nhanh gọn nhất: thay trực tiếp chân bóng H4, H7, H11, HB3, 9005/9006 không cần mở đèn.",
    specs: [
      { label: "Chân bóng", value: "H4 / H7 / H11 / 9005 / 9006" },
      { label: "Công suất", value: "55W ổn định dòng" },
      { label: "Tản nhiệt", value: "Quạt + Ống dẫn nhiệt kép" },
    ],
    highlights: [
      "Cải thiện độ sáng rõ rệt, giữ 100% kết cấu đèn nguyên bản",
      "Lắp đặt cực nhanh, dễ dàng về zin bất cứ lúc nào",
    ],
  },
  {
    slug: "bi-laser-henvvei-l95-pro",
    name: "Bi Laser Henvvei L95 Pro – Chiếu Xa Đỉnh Cao",
    category: "den-tang-sang",
    brand: "HENVVEI",
    price: 16500000,
    priceLabel: "16.500.000đ",
    warranty: "Bảo hành 36 tháng",
    promoTag: "Flagship Bi Laser",
    visual: "biled",
    photo: "/images/hero-headlight.jpg",
    shortDesc:
      "Module Bi-Laser cao cấp chuyên trị các cung đường cao tốc và quốc lộ ban đêm với tầm chiếu xa trên 800m và dải Cos rộng đều.",
    specs: [
      { label: "Nguồn sáng", value: "Chip LED + Diode Laser Osram" },
      { label: "Công suất Pha", value: "90W" },
      { label: "Nhiệt màu", value: "5500K tự nhiên" },
    ],
    highlights: [
      "Độ gom tâm pha siêu mạnh giúp phát hiện chướng ngại vật từ rất xa",
      "Lens phủ Polarized tím sang trọng, độ bền cao",
    ],
  },
  {
    slug: "bi-led-titan-black-2-0",
    name: "Bi LED Titan Black & GTR G-LED Cao Cấp",
    category: "den-tang-sang",
    brand: "TITAN",
    price: 7500000,
    priceLabel: "7.500.000đ",
    warranty: "Bảo hành 36 tháng",
    promoTag: "Bền bỉ ổn định",
    visual: "biled",
    photo: "/images/product-biled.jpg",
    shortDesc:
      "Lựa chọn hoàn hảo cho xe có hốc đèn hẹp hoặc xe cần ánh sáng vàng nhẹ 4800K đi mưa đèo dốc an toàn.",
    specs: [
      { label: "Thương hiệu", value: "TITAN / GTR" },
      { label: "Công suất", value: "55W – 65W" },
      { label: "Nhiệt màu", value: "4800K – 5500K" },
    ],
    highlights: [
      "Thiết kế đuôi ngắn lắp đẹp trên hầu hết các mẫu xe Nhật, Hàn, Mỹ",
      "Ánh sáng mịn mắt, ít mỏi mắt khi lái đêm dài",
    ],
  },

  // 3. MÀN HÌNH ANDROID
  {
    slug: "man-hinh-lien-khoi-gba-360-vinfast-vf3",
    name: "Màn Hình Liền Khối GBA Kèm Camera 360 Cho VinFast VF3",
    category: "man-hinh-android",
    brand: "GBA",
    price: 11900000,
    priceLabel: "11.900.000đ",
    warranty: "Bảo hành 24 tháng",
    promoTag: "Hot cho VinFast VF3",
    featured: true,
    visual: "screen",
    photo: "/images/hero-cockpit.jpg",
    shortDesc:
      "Giải pháp màn hình dài liền khối ODO + giải trí Android tích hợp Camera 360 độ sắc nét thiết kế riêng chuẩn form Taplo VinFast VF3.",
    specs: [
      { label: "Dòng xe", value: "VinFast VF3" },
      { label: "Tính năng nổi bật", value: "Liền khối ODO + Android + Cam 360" },
      { label: "Kết nối", value: "Sim 4G / CarPlay không dây" },
      { label: "Lắp đặt", value: "Cắm giắc zin 100%" },
    ],
    highlights: [
      "Thay đổi hoàn toàn khoang lái VF3 với giao diện đồng hồ ODO hiện đại",
      "Quan sát toàn cảnh 360 độ xung quanh xe giúp đỗ xe hẻm nhỏ cực dễ",
      "Đã thi công thực tế nhiều xe VF3 tại xưởng 1997 Detailing Phan Rang",
    ],
  },
  {
    slug: "man-hinh-android-bravigo-blux-2k",
    name: "Màn Hình Android Bravigo Blux 2K Tích Hợp Camera 360",
    category: "man-hinh-android",
    brand: "BRAVIGO",
    price: 12800000,
    priceLabel: "12.800.000đ",
    warranty: "Bảo hành 24 tháng",
    promoTag: "Đối tác Bravigo chính hãng",
    featured: true,
    visual: "screen",
    photo: "/images/hero-cockpit.jpg",
    shortDesc:
      "Màn hình tràn viền độ phân giải 2K siêu nét từ Bravigo, chip xử lý đa nhân mượt mà, hỗ trợ âm thanh DSP và camera 360 Sony.",
    specs: [
      { label: "Độ phân giải", value: "2000 x 1200 (2K QLED)" },
      { label: "Cấu hình", value: "RAM 4GB / ROM 32GB – 64GB" },
      { label: "Âm thanh", value: "DSP 32 kênh" },
    ],
    highlights: [
      "Mặt dưỡng thiết kế theo xe khít tuyệt đối, không chế cháo taplo",
      "Ra lệnh giọng nói tiếng Việt 3 miền mở dẫn đường, YouTube",
    ],
  },
  {
    slug: "man-hinh-icar-elliview-s5-360",
    name: "Màn Hình Android ICAR Elliview S5 Basic / Deluxe",
    category: "man-hinh-android",
    brand: "ICAR",
    price: 10800000,
    priceLabel: "10.800.000đ",
    warranty: "Bảo hành 36 tháng",
    promoTag: "Hệ sinh thái ICAR Việt Nam",
    visual: "screen",
    photo: "/images/hero-cockpit.jpg",
    shortDesc:
      "Trang bị giao diện Elligo độc quyền hiển thị tốc độ GSpeed, cảnh báo phạt nguội, áp suất lốp và giải trí ICAR Entertainment không quảng cáo.",
    specs: [
      { label: "Hệ điều hành", value: "Android 12" },
      { label: "Tiện ích độc quyền", value: "GSpeed + ICAR V + MyCar+" },
      { label: "Camera", value: "Hỗ trợ AHD / 360 độ" },
    ],
    highlights: [
      "Đồng bộ hoàn hảo với cảm biến áp suất lốp ICAR Ellisafe",
      "Cảnh báo giới hạn tốc độ & camera giao thông chính xác trên toàn quốc",
    ],
  },
  {
    slug: "man-hinh-zestech-z100",
    name: "Màn Hình Android Zestech Z100 / ZX10",
    category: "man-hinh-android",
    brand: "ZESTECH",
    price: 8400000,
    priceLabel: "8.400.000đ",
    warranty: "Bảo hành 24 tháng",
    promoTag: "Tặng kèm phụ kiện",
    visual: "screen",
    shortDesc:
      "Dòng màn hình quốc dân Zestech bền bỉ, hỗ trợ định vị quản lý xe từ xa, kiểm tra phạt nguội và chia đôi màn hình đa nhiệm.",
    specs: [
      { label: "Kích thước", value: "9 / 10 Inch IPS" },
      { label: "Cấu hình", value: "RAM 4GB / ROM 32GB" },
      { label: "Dẫn đường", value: "Vietmap / Google Maps" },
    ],
    highlights: [
      "Độ ổn định cao, dễ sử dụng cho mọi lứa tuổi",
      "Tương thích điều khiển vô lăng nguyên bản của xe",
    ],
  },
  {
    slug: "man-hinh-winca-s300-pro-qled",
    name: "Màn Hình Thông Minh Winca S300+ Pro QLED",
    category: "man-hinh-android",
    brand: "WINCA",
    price: 9200000,
    priceLabel: "9.200.000đ",
    warranty: "Bảo hành 24 tháng",
    promoTag: "Đại lý chính hãng Winca",
    visual: "screen",
    shortDesc:
      "Màn hình QLED sắc nét tích hợp DSP tùy chỉnh âm thanh chuyên sâu, kết nối CarPlay không dây và sim 4G tốc độ cao.",
    specs: [
      { label: "Tấm nền", value: "QLED 1280x720" },
      { label: "RAM / ROM", value: "4GB / 32GB" },
      { label: "Kết nối", value: "4G LTE / Wi-Fi Dual Band" },
    ],
    highlights: [
      "Hỗ trợ lắp đặt kèm mặt dưỡng & Canbus zin theo xe",
      "Tặng kèm camera hành trình USB hoặc Vietmap bản quyền",
    ],
  },

  // 4. CAMERA HÀNH TRÌNH
  {
    slug: "camera-hanh-trinh-70mai-4k-a810-lite",
    name: "Camera Hành Trình 70mai 4K A810 Lite (Trước & Sau)",
    category: "camera-hanh-trinh",
    brand: "70mai",
    price: 3390000,
    priceLabel: "3.390.000đ",
    warranty: "Bảo hành 12 tháng",
    promoTag: "Ghi hình 4K HDR",
    visual: "dashcam",
    shortDesc:
      "Ghi hình siêu nét độ phân giải 4K UHD cả ngày lẫn đêm, nhận diện biển số rõ ràng, hỗ trợ giám sát đỗ xe 24h và xem video qua app Wi-Fi.",
    specs: [
      { label: "Độ phân giải", value: "4K 3840x2160P" },
      { label: "Góc quay", value: "150 độ rộng" },
      { label: "Kết nối", value: "Wi-Fi App 70mai + GPS tích hợp" },
    ],
    highlights: [
      "Thiết kế nhỏ gọn giấu sau gương chiếu hậu, không khuất tầm nhìn",
      "Đi dây âm trần gọn gàng chuẩn kỹ thuật tại 1997 Detailing",
    ],
  },
  {
    slug: "camera-guong-vietmap-v740",
    name: "Camera Gương Điện Tử Vietmap V740 Kiêm Cảnh Báo Tốc Độ",
    category: "camera-hanh-trinh",
    brand: "VIETMAP",
    price: 8990000,
    priceLabel: "8.990.000đ",
    warranty: "Bảo hành 12 tháng",
    promoTag: "Gương điện tử + Vietmap Live",
    visual: "dashcam",
    shortDesc:
      "Camera dạng gương tràn viền tích hợp màn hình hiển thị lùi góc rộng và cảnh báo biển báo giao thông bằng giọng nói tiếng Việt.",
    specs: [
      { label: "Kiểu dáng", value: "Gương chiếu hậu điện tử 11.26 inch" },
      { label: "Kênh ghi hình", value: "Trước 2K + Sau Full HD chống nước" },
      { label: "Cảnh báo", value: "Tốc độ, cấm vượt, camera phạt nguội" },
    ],
    highlights: [
      "Quan sát phía sau rõ nét bất chấp trời mưa hay chở hàng kín cốp",
      "Dữ liệu giao thông cập nhật liên tục toàn quốc",
    ],
  },
  {
    slug: "camera-hanh-trinh-vietmap-ts-2k-lite",
    name: "Camera Hành Trình Vietmap TS-2K Lite",
    category: "camera-hanh-trinh",
    brand: "VIETMAP",
    price: 2790000,
    priceLabel: "2.790.000đ",
    warranty: "Bảo hành 12 tháng",
    promoTag: "Pin siêu tụ điện bền bỉ",
    visual: "dashcam",
    shortDesc:
      "Camera nhỏ gọn không màn hình, dùng siêu tụ điện chịu nhiệt cực tốt dưới thời tiết nắng nóng Ninh Thuận, trích xuất video 5GHz nhanh chóng.",
    specs: [
      { label: "Ghi hình", value: "Trước Super HD 2K + Sau Full HD" },
      { label: "Nguồn lưu trữ", value: "Siêu tụ điện chống phồng pin" },
      { label: "Wi-Fi", value: "Băng tần kép 5GHz" },
    ],
    highlights: [
      "Cực kỳ bền dưới nhiệt độ cao trong cabin xe đỗ ngoài nắng",
      "Cảnh báo tốc độ giới hạn chính xác từng cung đường",
    ],
  },
  {
    slug: "guong-dien-tu-ai-adas-utour-c3m",
    name: "Gương Điện Tử AI ADAS Utour C3M – Cảnh Báo Tiền Va Chạm",
    category: "camera-hanh-trinh",
    brand: "ICAR",
    price: null,
    priceLabel: "Liên hệ báo giá",
    warranty: "Bảo hành 18 tháng",
    promoTag: "Công nghệ AI ADAS",
    visual: "dashcam",
    shortDesc:
      "Gương điện tử trang bị AI nhận diện phương tiện, người đi bộ và cảnh báo lệch làn, khoảng cách an toàn theo thời gian thực.",
    specs: [
      { label: "Công nghệ", value: "AI Computer Vision ADAS" },
      { label: "Kênh cam", value: "Ghi hình trước sau Full HD/2K" },
      { label: "Lắp đặt", value: "Chân gương zin theo từng dòng xe" },
    ],
    highlights: [
      "Gia tăng chủ động an toàn khi chạy cao tốc và đô thị đông đúc",
      "Chống chói điện tử tự động vào ban đêm",
    ],
  },

  // 5. ANDROID BOX
  {
    slug: "android-box-vietmap-bs10-lite",
    name: "Android Box Vietmap BS10 Lite",
    category: "android-box",
    brand: "VIETMAP",
    price: 4990000,
    priceLabel: "4.990.000đ",
    warranty: "Bảo hành 24 tháng",
    promoTag: "Tặng Vietmap Live",
    visual: "box",
    shortDesc:
      "Cắm cổng USB CarPlay biến màn hình nguyên bản thành hệ điều hành Android thông minh trong 10 giây, giữ nguyên màn zin và bảo hành xe.",
    specs: [
      { label: "Chipset", value: "Qualcomm Snapdragon 6125 8 nhân" },
      { label: "RAM / ROM", value: "4GB / 64GB" },
      { label: "Tặng kèm", value: "Bản quyền Vietmap Live 24 tháng" },
    ],
    highlights: [
      "Tản nhiệt tốt, hoạt động mượt mà với CarPlay không dây",
      "Phù hợp Mazda, Toyota, Ford, Kia, Hyundai đời mới có màn zin đẹp",
    ],
  },
  {
    slug: "android-box-zestech-dx265-plus",
    name: "Android Box Zestech DX265 Plus Thế Hệ 2",
    category: "android-box",
    brand: "ZESTECH",
    price: 6500000,
    priceLabel: "6.500.000đ",
    warranty: "Bảo hành 24 tháng",
    promoTag: "Tự động cập nhật OTA",
    visual: "box",
    shortDesc:
      "Android Box thiết kế nhỏ gọn, chip 8 nhân mạnh mẽ, hỗ trợ chia đôi màn hình vừa xem dẫn đường vừa nghe nhạc YouTube.",
    specs: [
      { label: "RAM / ROM", value: "4GB / 64GB" },
      { label: "Kết nối", value: "Sim 4G, GPS độc lập, Bluetooth 5.0" },
      { label: "Tính năng", value: "Kiki AI giọng nói tiếng Việt" },
    ],
    highlights: [
      "Không tháo lắp bất kỳ chi tiết taplo nào của xe",
      "Chuyển đổi qua lại giữa giao diện zin và Android chỉ 1 chạm",
    ],
  },
  {
    slug: "android-box-icar-elliview-d5",
    name: "Android Box ICAR Elliview D5",
    category: "android-box",
    brand: "ICAR",
    price: 7800000,
    priceLabel: "7.800.000đ",
    warranty: "Bảo hành 36 tháng",
    promoTag: "Chuẩn giao diện Elligo Smart",
    visual: "box",
    shortDesc:
      "Android Box thiết kế nhôm tản nhiệt nguyên khối siêu mát, tùy biến kích thước tự động cho mọi màn hình dài ngang hoặc dọc.",
    specs: [
      { label: "Chip", value: "Snapdragon 6125 thế hệ mới" },
      { label: "Tích hợp", value: "GSpeed cảnh báo tốc độ + ICAR Appstore" },
      { label: "Bảo hành", value: "3 năm chính hãng ICAR" },
    ],
    highlights: [
      "Khởi động nhanh cùng xe, tương thích cực tốt với Mazda Connect & Toyota",
      "Hiển thị trực quan áp suất lốp và widget dẫn đường ngay màn hình chính",
    ],
  },
  {
    slug: "android-box-bravigo-s22-pro",
    name: "Android Box Bravigo S22 Pro Max",
    category: "android-box",
    brand: "BRAVIGO",
    price: 6900000,
    priceLabel: "6.900.000đ",
    warranty: "Bảo hành 24 tháng",
    promoTag: "Cấu hình cao RAM 8GB",
    visual: "box",
    shortDesc:
      "Hiệu năng mạnh mẽ với bộ nhớ lớn chạy mượt cùng lúc nhiều ứng dụng giải trí, bản đồ và kết nối HDMI xuất màn hình phụ.",
    specs: [
      { label: "RAM / ROM", value: "8GB / 128GB" },
      { label: "Tiện ích", value: "Điều khiển giọng nói + CarPlay không dây" },
    ],
    highlights: [
      "Chuyển đổi đa nhiệm cực nhanh không giật lag",
      "Cài sẵn trọn bộ bản đồ & giải trí tại 1997 Detailing",
    ],
  },

  // 6. ÂM THANH Ô TÔ
  {
    slug: "loa-subwoofer-helix-u-10a",
    name: "Loa Subwoofer Gầm Ghế 10″ Active Helix U 10A (Germany)",
    category: "am-thanh-o-to",
    brand: "HELIX",
    price: 8900000,
    priceLabel: "8.900.000đ",
    warranty: "Bảo hành 24 tháng",
    promoTag: "Âm trầm chuẩn Đức",
    featured: true,
    visual: "audio",
    shortDesc:
      "Sub điện gầm ghế 10 inch thiết kế nhôm đúc nguyên khối từ thương hiệu Audiotec Fischer (Đức), tái tạo dải trầm sâu, chắc gọn không ù.",
    specs: [
      { label: "Thương hiệu", value: "HELIX (Germany)" },
      { label: "Công suất", value: "180W RMS / 360W Max" },
      { label: "Kích thước loa", value: "10 Inch (25 cm)" },
      { label: "Lắp đặt", value: "Gọn dưới gầm ghế phụ, giữ zin 100%" },
    ],
    highlights: [
      "Bổ sung dải bass uy lực mà loa zin theo xe thường thiếu hụt",
      "Tặng kèm bộ điều khiển bass rời đặt tiện lợi gần tay lái",
    ],
  },
  {
    slug: "loa-phan-tan-focal-auditor-ase-165",
    name: "Loa Phân Tần 2 Đường Tiếng Focal ASE 165 (Pháp)",
    category: "am-thanh-o-to",
    brand: "FOCAL",
    price: 4950000,
    priceLabel: "4.950.000đ",
    warranty: "Bảo hành 24 tháng",
    promoTag: "Hi-Res Car Audio",
    visual: "audio",
    shortDesc:
      "Cặp loa cánh cửa 2-way gồm loa Mid-Bass màng Polypropylene và Treble nhôm đảo ngược đặc trưng của Focal giúp giọng hát tách bạch, sáng rõ.",
    specs: [
      { label: "Thương hiệu", value: "FOCAL (France)" },
      { label: "Đường kính", value: "6.5 Inch (165mm)" },
      { label: "Công suất RMS / Max", value: "60W / 120W" },
      { label: "Độ nhạy", value: "91.5 dB" },
    ],
    highlights: [
      "Dễ kéo kể cả khi dùng trực tiếp với màn hình Android hoặc đầu zin",
      "Tặng kèm vòng đệm loa & xử lý tiêu âm cánh cửa cơ bản",
    ],
  },
  {
    slug: "combo-am-thanh-dsp-maestro-focal",
    name: "Combo Nâng Cấp Âm Thanh DSP Helix / Maestro + Loa Focal",
    category: "am-thanh-o-to",
    brand: "MAESTRO",
    price: 16500000,
    priceLabel: "Từ 16.500.000đ",
    warranty: "Bảo hành 24 tháng",
    promoTag: "Setup theo gu nghe nhạc",
    visual: "audio",
    shortDesc:
      "Cấu hình nâng cấp toàn diện 4 cánh + Amply tích hợp DSP căn chỉnh âm hình bằng micro RTA chuẩn phòng thu tại Workshop 1997 Detailing.",
    specs: [
      { label: "Thành phần", value: "DSP Amplifier + Cặp loa phân tần + Sub" },
      { label: "Căn chỉnh", value: "Time Alignment & EQ 31 band" },
    ],
    highlights: [
      "Sân khấu âm thanh nổi ngay trên taplo đúng vị trí ghế lái",
      "Lắp đặt giắc chuyển zin theo xe, không cắt dây nguồn nguyên bản",
    ],
  },
  {
    slug: "cach-am-chong-on-cua-san-maestro",
    name: "Gói Cách Âm Chống Ồn Cửa – Hốc Bánh – Sàn Xe",
    category: "am-thanh-o-to",
    brand: "MAESTRO",
    price: 7500000,
    priceLabel: "Từ 7.500.000đ",
    warranty: "Bảo hành trọn đời vật liệu",
    promoTag: "Không mùi, không chảy nhựa",
    visual: "audio",
    shortDesc:
      "Vật liệu cao su butyl cao cấp nhập khẩu kết hợp lớp tiêu âm bọt kín giúp giảm 50–70% tiếng lốp, tiếng gió và tiếng tôn cánh cửa.",
    specs: [
      { label: "Vị trí thi công", value: "4 cánh cửa / Sàn / 4 hốc bánh" },
      { label: "Chất liệu", value: "Butyl + Nhôm định hình + Bông tiêu âm" },
    ],
    highlights: [
      "Cửa đóng chắc nịch như xe hạng sang và tăng chất lượng tiếng bass của loa",
      "Cam kết vật liệu sạch an toàn sức khỏe dưới nắng nóng",
    ],
  },

  // 7. PHỤ KIỆN & DETAILING
  {
    slug: "cam-bien-ap-suat-lop-icar-ellisafe-c340",
    name: "Cảm Biến Áp Suất Lốp ICAR Ellisafe C340 (Van Trong)",
    category: "phu-kien",
    brand: "ICAR",
    price: 2800000,
    priceLabel: "2.800.000đ",
    warranty: "Bảo hành 36 tháng",
    promoTag: "Hiển thị lên màn Android/App",
    visual: "accessory",
    shortDesc:
      "Cảnh báo rò rỉ hơi, quá nhiệt lốp chính xác từng giây qua màn hình Android hoặc điện thoại thông minh, an toàn tối đa khi đi cao tốc.",
    specs: [
      { label: "Loại van", value: "4 Van trong hợp kim siêu bền" },
      { label: "Pin cảm biến", value: "Panasonic Nhật ~5 năm" },
      { label: "Đảo lốp", value: "Thao tác 1 chạm trên ứng dụng" },
    ],
    highlights: [
      "Lắp đặt cân bằng động chuẩn xác cho cả 4 bánh xe",
      "Cảnh báo âm thanh ngay khi áp suất xuống dưới ngưỡng an toàn",
    ],
  },
  {
    slug: "goi-phu-kien-vinfast-vf3-toan-dien",
    name: "Combo Đồ Chơi & Phụ Kiện Nâng Cấp VinFast VF3",
    category: "phu-kien",
    brand: "1997 STUDIO",
    price: null,
    priceLabel: "Từ 5.500.000đ",
    warranty: "Bảo hành 12–24 tháng",
    promoTag: "Chuyên đề VF3 tại Phan Rang",
    featured: true,
    visual: "accessory",
    photo: "/images/hero-studio.jpg",
    shortDesc:
      "Trọn gói biến hình VF3: ốp lazang/mâm, thảm sàn đúc khuôn, bệ tỳ tay, phim cách nhiệt 3M/NTECH, gương gập điện, đèn LED tăng sáng & màn hình 360.",
    specs: [
      { label: "Dòng xe", value: "VinFast VF3" },
      { label: "Hạng mục", value: "Ngoại thất – Nội thất – Điện tử an toàn" },
      { label: "An toàn điện", value: "Giắc cắm chuyên biệt chuẩn xe điện" },
    ],
    highlights: [
      "Tư vấn gói độ theo ngân sách thực tế từ cơ bản đến full option",
      "Đã hoàn thiện nhiều mẫu VF3 cá tính tại 1997 Detailing",
    ],
  },
  {
    slug: "mam-duc-the-thao-lenso-chinh-hang",
    name: "Mâm Đúc Thể Thao Lenso Wheels (Chính Hãng Thái Lan)",
    category: "phu-kien",
    brand: "LENSO",
    price: null,
    priceLabel: "Liên hệ theo size",
    warranty: "Bảo hành cấu trúc chính hãng",
    promoTag: "Đại lý Lenso Ninh Thuận",
    visual: "accessory",
    shortDesc:
      "Mâm đúc hợp kim Flow Forming siêu nhẹ, chịu tải cao từ Lenso Thái Lan cho SUV, bán tải, sedan và các mẫu xe độ stance.",
    specs: [
      { label: "Thương hiệu", value: "LENSO (Thailand)" },
      { label: "Kích thước", value: "15″ – 17″ – 18″ – 20″" },
      { label: "Tùy chọn", value: "Đa dạng PCD & Offset theo xe" },
    ],
    highlights: [
      "Tạo diện mạo thể thao, hầm hố và cải thiện độ ổn định thân xe",
      "Hỗ trợ cân bằng động & thay van cảm biến áp suất lốp chuẩn chỉ",
    ],
  },
  {
    slug: "dung-dich-phu-gia-voltronic-germany",
    name: "Dầu Nhớt & Phụ Gia Chăm Sóc Động Cơ Voltronic Germany",
    category: "phu-kien",
    brand: "VOLTRONIC",
    price: 480000,
    priceLabel: "Từ 480.000đ",
    warranty: "Nhập khẩu chính hãng Đức",
    promoTag: "Schmierstoffe Deutschland",
    visual: "accessory",
    shortDesc:
      "Phụ gia súc béc xăng/dầu G20, D22, dầu nhớt tổng hợp toàn phần Voltronic giúp máy êm, tiết kiệm nhiên liệu và bảo vệ động cơ tối đa.",
    specs: [
      { label: "Xuất xứ", value: "Đức (Germany)" },
      { label: "Sản phẩm", value: "G20 / D22 / E59 / Nhớt tổng hợp" },
    ],
    highlights: [
      "Làm sạch muội than kim phun và buồng đốt hiệu quả ngay từ bình đầu tiên",
      "Phân phối chính hãng trực tiếp tại 1997 Detailing",
    ],
  },
];

export const SERVICES: ServicePackage[] = [
  {
    slug: "nang-cap-xe-dien-vf3",
    title: "Nâng Cấp VinFast VF3 & Xe Điện Chuẩn An Toàn",
    subtitle: "Màn hình liền khối GBA 360, độ đèn, phim cách nhiệt, phụ kiện tiện ích",
    badge: "Thế mạnh 1997 Detailing",
    priceFrom: "Theo cấu hình từ 3.5tr",
    duration: "2 – 6 giờ",
    image: "/images/hero-studio.jpg",
    visual: "screen",
    description:
      "Gói nâng cấp toàn diện cho VinFast VF3 và các dòng xe điện đô thị với nguyên tắc giữ an toàn tuyệt đối cho hệ thống điện pin cao áp.",
    steps: [
      "Kiểm tra tổng thể & tư vấn cấu hình phù hợp nhu cầu sử dụng",
      "Lắp đặt màn hình liền khối GBA / Android tích hợp camera 360",
      "Dán phim cách nhiệt chống nóng, thảm sàn, bệ tỳ tay & phụ kiện ngoại thất",
      "Kiểm tra lỗi hệ thống, test camera và bàn giao hướng dẫn chi tiết",
    ],
  },
  {
    slug: "dan-ppf-bao-ve-son",
    title: "Dán PPF TPU Bảo Vệ Sơn Zin Toàn Diện",
    subtitle: "Chống đá văng, xước dăm, tự phục hồi vết xước dưới nhiệt độ",
    badge: "Bảo hành 5 – 7 năm",
    priceFrom: "Từ 18.000.000đ (Full xe)",
    duration: "1 – 2 ngày",
    image: "/images/service-ppf.jpg",
    visual: "ppf",
    description:
      "Sử dụng vật liệu TPU đàn hồi cao cấp trong suốt như pha lê, bảo vệ lớp sơn nguyên bản khỏi sỏi đá, quẹt nhẹ và tia UV khắc nghiệt vùng biển.",
    steps: [
      "Rửa xe 3 bước chi tiết & tẩy bụi sắt, nhựa đường bề mặt sơn",
      "Hiệu chỉnh đánh bóng nhẹ làm phẳng bề mặt trước khi vào phim",
      "Cắt CNC chuẩn form xe và thi công gấp mép thẩm mỹ trong phòng kín",
      "Sấy định hình mép phim và kiểm tra lại sau 48 giờ",
    ],
  },
  {
    slug: "phu-ceramic-hieu-chinh-son",
    title: "Hiệu Chỉnh Sơn & Phủ Ceramic 9H Siêu Bóng",
    subtitle: "Xóa 95% quầng xước mạng nhện, tạo độ bóng sâu và hiệu ứng lá sen",
    badge: "Quy trình Detailing Studio",
    priceFrom: "Từ 6.500.000đ",
    duration: "1 – 1.5 ngày",
    image: "/images/after-detailing.jpg",
    visual: "ppf",
    description:
      "Trả lại vẻ đẹp bóng gương sâu thẳm cho xe đã qua sử dụng hoặc bảo vệ lớp bóng bền bỉ cho xe mới nhận từ hãng.",
    steps: [
      "Kiểm tra độ dày sơn bằng máy đo kỹ thuật số",
      "Đánh bóng hiệu chỉnh 3 bước loại bỏ vết xước xoáy và ố nước",
      "Tẩy dầu bề mặt IPA và phủ 2–3 lớp Ceramic 9H đồng đều",
      "Sấy đèn hồng ngoại giúp lớp phủ liên kết bền chặt",
    ],
  },
  {
    slug: "dan-phim-cach-nhiet-3m-llumar",
    title: "Dán Phim Cách Nhiệt 3M & LLumar Chính Hãng",
    subtitle: "Chống nóng vượt trội dưới nắng Phan Rang, bảo vệ nội thất & sức khỏe",
    badge: "Cản tia UV 99.9%",
    priceFrom: "Từ 4.500.000đ",
    duration: "90 – 150 phút",
    image: "/images/service-ppf.jpg",
    visual: "film",
    description:
      "Cam kết phim thật 100%, kiểm tra thông số cản tia hồng ngoại bằng đèn test chuyên dụng ngay trước mắt khách hàng.",
    steps: [
      "Bóc phim cũ (nếu có) & tẩy sạch keo thừa không làm xước kính",
      "Sấy tạo form kính lái bên ngoài chuẩn xác",
      "Vào phim trong phòng sạch hạn chế bụi lọt khe",
      "Kích hoạt bảo hành điện tử chính hãng và cấp tem đại lý",
    ],
  },
  {
    slug: "do-den-tang-sang-bi-led",
    title: "Độ Đèn Bi-LED, Bi Laser & Bi Gầm An Toàn",
    subtitle: "X-Light, Titan, GTR, Henvvei — Cân chỉnh tiêu cự laser, giắc zin 100%",
    badge: "Không chói mắt xe đối diện",
    priceFrom: "Từ 2.000.000đ",
    duration: "2 – 4 giờ",
    image: "/images/hero-headlight.jpg",
    visual: "biled",
    description:
      "Giải pháp nâng cấp ánh sáng bài bản giúp lái xe ban đêm trên Quốc lộ 1A hay đường đèo tự tin và an toàn hơn hẳn đèn nguyên bản.",
    steps: [
      "Hấp tách keo chuyên dụng bảo toàn chóa đèn nguyên bản",
      "Lắp Bi bằng pat CNC theo xe và đấu nối giắc zin qua cầu chì riêng",
      "Cân chỉnh đường cắt pha/cos chuẩn thước laser",
      "Vào keo đèn chịu nhiệt chống hấp hơi nước",
    ],
  },
  {
    slug: "phu-gam-chong-ri-cach-am",
    title: "Phủ Gầm Chống Rỉ & Cách Âm Chống Ồn Khoang Xe",
    subtitle: "Bảo vệ khung gầm khỏi hơi muối biển & cát đá, giảm ồn lốp hiệu quả",
    badge: "Chuyên dụng vùng biển",
    priceFrom: "Từ 3.200.000đ",
    duration: "4 – 6 giờ",
    image: "/images/hero-studio.jpg",
    visual: "audio",
    description:
      "Ninh Thuận có độ mặn không khí cao gần biển: phủ gầm sớm giúp ngăn oxy hóa khung sườn, kết hợp cách âm giúp khoang lái êm ái hơn.",
    steps: [
      "Tháo bánh, tấm chắn bùn & rửa gầm áp lực cao tẩy sạch rỉ nhẹ",
      "Che chắn kỹ ống xả, cảm biến, đĩa phanh và hệ thống treo",
      "Phun phủ đều vật liệu gốc cao su non chống rỉ đàn hồi cao",
      "Lắp đặt lại chuẩn lực siết ốc & nghiệm thu dưới cầu nâng",
    ],
  },
  {
    slug: "ve-sinh-noi-that-khoang-may",
    title: "Vệ Sinh Nội Thất – Khoang Máy & Rửa Xe Chi Tiết",
    subtitle: "Làm sạch hơi nước nóng, dưỡng ghế da & nhựa nhám không bóng nhờn",
    badge: "Chăm sóc định kỳ",
    priceFrom: "Từ 850.000đ",
    duration: "2 – 4 giờ",
    image: "/images/before-detailing.jpg",
    visual: "accessory",
    description:
      "Loại bỏ bụi mịn, nấm mốc mùi điều hòa, vết bẩn trần/ghế và làm sạch khoang động cơ an toàn cho cảm biến điện tử.",
    steps: [
      "Hút bụi chuyên sâu mọi khe kẽ và vệ sinh trần, taplo, tapi cửa",
      "Giặt thảm, làm sạch da bằng dung dịch pH trung tính và dưỡng mềm da",
      "Bọc che cổ hút & hộp ECU khi vệ sinh khoang máy bằng hơi nước/dung dịch chuyên dụng",
      "Khử khuẩn nano ozone không gian cabin",
    ],
  },
  {
    slug: "nang-cap-am-thanh-car-audio",
    title: "Workshop Car Audio – Focal / Helix / Maestro",
    subtitle: "Nghe thử trực tiếp tại xưởng, nâng cấp loa phân tần, DSP & Sub gầm",
    badge: "Car Audio & Accessories",
    priceFrom: "Từ 4.950.000đ",
    duration: "3 – 5 giờ",
    image: "/images/hero-cockpit.jpg",
    visual: "audio",
    description:
      "Nâng cấp hệ thống âm thanh ô tô từ mức nghe nhạc giải trí hàng ngày đến cấu hình Audiophile căn chỉnh DSP chuẩn xác.",
    steps: [
      "Khảo sát hệ thống loa zin & gu nghe nhạc của chủ xe",
      "Thi công dây dẫn OFC bọc lưới chống nhiễu & cầu chì bảo vệ riêng",
      "Lắp đặt loa bằng vòng đệm chống ẩm + tiêu âm cánh cửa",
      "Đo đáp tuyến & căn chỉnh DSP tối ưu cho vị trí người lái",
    ],
  },
];

export const COMPLETED_PROJECTS: CompletedProject[] = [
  {
    slug: "vinfast-vf3-man-hinh-gba-360-full-phu-kien",
    title: "VinFast VF3 Lên Màn Hình Liền Khối GBA Kèm 360 & Full Đồ Chơi",
    carModel: "VinFast VF3",
    categoryTag: "Màn hình 360 • Phụ kiện EV",
    dateLabel: "Thi công thực tế tại 1997 Detailing",
    image: "/images/hero-studio.jpg",
    summary:
      "Lột xác hoàn toàn khoang lái và ngoại thất cho chiếc VF3 với màn hình liền khối GBA tích hợp Camera 360 độ, phim cách nhiệt chống nóng và gói phụ kiện tiện nghi.",
    upgrades: [
      "Màn hình liền khối GBA + Camera 360 toàn cảnh",
      "Phim cách nhiệt chống nóng toàn xe",
      "Thảm sàn đúc khuôn, bệ tỳ tay & phụ kiện an toàn điện",
    ],
  },
  {
    slug: "toyota-yaris-cross-phim-cach-nhiet-3m",
    title: "Toyota Yaris Cross – Dán Full Phim Cách Nhiệt 3M Chính Hãng",
    carModel: "Toyota Yaris Cross",
    categoryTag: "Phim cách nhiệt 3M",
    dateLabel: "Thi công thực tế tại 1997 Detailing",
    image: "/images/service-ppf.jpg",
    summary:
      "Khách hàng chọn 1997 Detailing nâng cấp trọn bộ phim cách nhiệt 3M ngay khi vừa nhận xe để chống lại nắng nóng đặc trưng của Ninh Thuận.",
    upgrades: [
      "Kính lái & toàn bộ kính sườn/hậu phim 3M chính hãng",
      "Đo test chỉ số cản tia UV/IRR trực tiếp trước bàn giao",
      "Kích hoạt bảo hành điện tử 3M 10 năm",
    ],
  },
  {
    slug: "mazda-2-nang-cap-cong-nghe-tien-nghi-an-toan",
    title: "Mazda 2 Nâng Cấp Công Nghệ – Tiện Nghi & An Toàn Vượt Trội",
    carModel: "Mazda 2",
    categoryTag: "Công nghệ khoang lái",
    dateLabel: "Thi công thực tế tại 1997 Detailing",
    image: "/images/hero-cockpit.jpg",
    summary:
      "Bổ sung các trang bị công nghệ dẫn đường, cảnh báo tốc độ và hỗ trợ quan sát giúp chiếc Mazda 2 di chuyển tự tin hơn cả trong phố lẫn đường trường.",
    upgrades: [
      "Giải pháp Android thông minh giữ trọn vẹn hệ thống zin Mazda",
      "Camera hành trình ghi hình sắc nét & cảnh báo giao thông",
      "Cảm biến hỗ trợ lái an toàn",
    ],
  },
  {
    slug: "ford-ecosport-nang-cap-phu-kien-icar-am-thanh",
    title: "Ford EcoSport Nâng Cấp Phụ Kiện Tiện Ích & Âm Thanh ICAR",
    carModel: "Ford EcoSport",
    categoryTag: "ICAR • Âm thanh ô tô",
    dateLabel: "Thi công thực tế tại 1997 Detailing",
    image: "/images/hero-cockpit.jpg",
    summary:
      "Nâng cấp hệ sinh thái phụ kiện tiện ích ICAR kết hợp cải thiện dải âm thanh trong xe sống động, sắc nét hơn.",
    upgrades: [
      "Màn hình & Cảm biến áp suất lốp ICAR Ellisafe",
      "Nâng cấp loa & căn chỉnh âm thanh",
      "Đi dây ẩn gọn chuẩn kỹ thuật Ford",
    ],
  },
  {
    slug: "nang-cap-anh-sang-bi-led-xe-gia-dinh",
    title: "SUV Gia Đình Nâng Cấp Bi-LED & Bi Gầm Chuẩn Mặt Cắt",
    carModel: "SUV / Bán tải",
    categoryTag: "Độ đèn tăng sáng",
    dateLabel: "Dự án tiêu biểu",
    image: "/images/hero-headlight.jpg",
    summary:
      "Thay thế ánh sáng halogen vàng yếu bằng cụm Bi-LED Projector kết hợp Bi Gầm 3 chế độ nhiệt màu, cải thiện tối đa tầm nhìn ban đêm.",
    upgrades: [
      "Cặp Bi-LED X-Light thế hệ mới pat bắt zin",
      "Bi Gầm chống nước IP68 phá sương 3 màu",
      "Cân chỉnh tiêu cự chuẩn không gây chói mắt",
    ],
  },
  {
    slug: "hieu-chinh-son-phu-ceramic-guong-bong",
    title: "Hiệu Chỉnh Sơn Xóa Xước Quầng & Phủ Ceramic 9H Cho Xe Đen",
    carModel: "Luxury SUV",
    categoryTag: "Detailing & Ceramic",
    dateLabel: "Dự án tiêu biểu",
    image: "/images/after-detailing.jpg",
    summary:
      "Phục hồi hoàn toàn bề mặt sơn đen bị quầng xước mạng nhện nặng thành bề mặt bóng gương sâu thẳm và khóa bóng bằng lớp phủ Ceramic 9H.",
    upgrades: [
      "Hiệu chỉnh đánh bóng 3 bước xóa 95% khuyết tật sơn",
      "Phủ Ceramic 9H đa lớp tạo hiệu ứng trượt nước lá sen",
      "Bảo dưỡng nhựa nhám & khoang máy toàn diện",
    ],
  },
];

export const ARTICLES: ArticleItem[] = [
  {
    slug: "kinh-nghiem-chon-phim-cach-nhiet-cho-nang-ninh-thuan",
    title: "Kinh nghiệm chọn phim cách nhiệt chuẩn cho thời tiết nắng gắt Phan Rang – Ninh Thuận",
    category: "Tư vấn kỹ thuật",
    readTime: "4 phút đọc",
    date: "Cập nhật 2026",
    image: "/images/service-ppf.jpg",
    excerpt:
      "Với bức xạ nhiệt cao quanh năm tại Ninh Thuận, đừng chỉ nhìn vào màu phim tối hay sáng — hãy xem kỹ chỉ số TSER, IRR và khả năng giữ tầm nhìn ban đêm.",
    content: [
      "Nhiều chủ xe thường nhầm lẫn rằng dán phim càng tối màu thì chống nóng càng tốt. Thực tế, những dòng phim tối màu giá rẻ chỉ cản ánh sáng nhìn thấy (VLT) khiến ban đêm lái xe rất nguy hiểm mà nhiệt lượng hồng ngoại vẫn xuyên qua làm nóng cabin.",
      "Khi chọn phim cách nhiệt tại các khu vực nắng gắt như Phan Rang – Ninh Thuận, bạn nên ưu tiên chỉ số Tổng cản năng lượng mặt trời (TSER) từ 55% trở lên cho kính lái và chỉ số cản tia hồng ngoại (IRR) trên 90%.",
      "Hai dòng phim được kiểm chứng thực tế tốt nhất tại 1997 Detailing hiện nay là 3M Crystalline (công nghệ 200 lớp quang học phi kim loại) và LLumar Nano Ceramic USA — vừa mát sâu khi chạy giữa trưa, vừa trong suốt rõ nét khi đi đêm và không cản sóng ePass/GPS.",
    ],
  },
  {
    slug: "goi-nang-cap-vinfast-vf3-an-toan-thiet-thuc",
    title: "Những món nâng cấp thiết thực và an toàn nhất cho chủ xe VinFast VF3 mới nhận xe",
    category: "Chuyên đề VF3",
    readTime: "5 phút đọc",
    date: "Cập nhật 2026",
    image: "/images/hero-studio.jpg",
    excerpt:
      "Tổng hợp lộ trình lên đồ hợp lý cho VF3 từ dán phim cách nhiệt, màn hình liền khối GBA 360 đến cảm biến áp suất lốp và độ đèn an toàn hệ thống điện.",
    content: [
      "VinFast VF3 có kiểu dáng nhỏ gọn cực kỳ cá tính nhưng khi lấy xe nguyên bản từ hãng thường thiếu phim cách nhiệt, camera lùi/360 và hệ thống giải trí đầy đủ.",
      "Tại 1997 Detailing, quy trình nâng cấp VF3 luôn đặt tiêu chí an toàn điện lên hàng đầu: sử dụng màn hình liền khối GBA có sẵn giắc chuyển zin theo xe kèm Camera 360 giúp quan sát 4 phía dễ dàng.",
      "Kết hợp dán phim cách nhiệt chống nóng cho diện tích kính dựng đứng của VF3 và thay bóng/cụm đèn LED chuẩn cắt sáng sẽ giúp chiếc xe đi phố lẫn đi tỉnh thoải mái hơn rất nhiều.",
    ],
  },
  {
    slug: "khi-nao-nen-dan-ppf-hay-phu-ceramic",
    title: "Nên dán PPF hay phủ Ceramic cho xe mới? Phân tích chi tiết để chọn đúng nhu cầu",
    category: "Detailing Studio",
    readTime: "4 phút đọc",
    date: "Cập nhật 2026",
    image: "/images/after-detailing.jpg",
    excerpt:
      "PPF và Ceramic không thay thế hoàn toàn nhau mà phục vụ hai mục tiêu khác biệt: chống va đập vật lý và chống bám bẩn – tăng độ bóng sâu.",
    content: [
      "Nếu bạn thường xuyên chạy đường trường Quốc lộ 1A nhiều xe tải, sỏi đá dễ văng vào nắp capo, cản trước và gương chiếu hậu, dán PPF TPU là giải pháp vật lý duy nhất ngăn trầy xước và tự phục hồi vết xước dăm.",
      "Ngược lại, Ceramic 9H đóng vai trò như lớp giáp hóa học giúp bề mặt sơn bóng sâu hơn, tạo hiệu ứng trượt nước lá sen, chống phân chim – nhựa cây ăn mòn sơn và giúp việc rửa xe tại nhà nhanh sạch hơn hẳn.",
      "Nhiều khách hàng chọn giải pháp tối ưu chi phí: dán PPF ở các vùng dễ trầy như mặt trước, chén cửa, màn hình nội thất và phủ Ceramic cho phần thân vỏ còn lại.",
    ],
  },
  {
    slug: "do-den-bi-led-co-anh-huong-dien-va-dang-kiem",
    title: "Độ đèn Bi-LED tăng sáng sao cho chuẩn kỹ thuật, văn minh và không chói mắt?",
    category: "Ánh sáng ô tô",
    readTime: "3 phút đọc",
    date: "Cập nhật 2026",
    image: "/images/hero-headlight.jpg",
    excerpt:
      "Độ đèn không chỉ là lắp bóng thật sáng mà là lắp đúng tiêu cự, đúng mặt cắt Cos và hệ thống dây nguồn có cầu chì bảo vệ riêng.",
    content: [
      "Sai lầm phổ biến nhất khi nâng cấp ánh sáng là thay bóng LED công suất cao vào chóa halogen phản xạ thông thường không có thấu kính (projector), khiến ánh sáng tóe loe gây chói mắt xe đối diện mà mặt đường lại không bám sáng.",
      "Thay vào đó, cụm Bi-LED hoặc Bi Gầm chính hãng sở hữu thấu kính hội tụ giúp cắt đường sáng ngang sắc nét ngay dưới tầm mắt tài xế ngược chiều.",
      "Tại 1997 Detailing, mọi bộ đèn đều dùng pat bắt CNC vừa zin chân đèn và bộ dây chuyển giắc qua cầu chì độc lập, đảm bảo an toàn điện và thẩm mỹ cao nhất.",
    ],
  },
];
