export const SITE_INFO = {
  brandShort: "1997 DETAILING",
  brandSub: "DETAILING & ACCESSORIES",
  brandFull: "1997 Detailing & Accessories – Trung Tâm Nâng Cấp & Chăm Sóc Xe Ninh Thuận",
  tagline: "Chuyên Đồ Chơi Xe Hơi • Âm Thanh • Detailing • PPF • Film Cách Nhiệt • Độ Đèn • Màn Android",
  address: "121 Trần Quang Diệu, P. Văn Hải, TP. Phan Rang - Tháp Chàm, Ninh Thuận",
  shortAddress: "121 Trần Quang Diệu, Phan Rang - Tháp Chàm",
  city: "Phan Rang - Tháp Chàm, Ninh Thuận",
  hotlinePrimary: "0899 199 997",
  hotlinePrimaryRaw: "0899199997",
  hotlineSecondary: "0355 426 141",
  hotlineSecondaryRaw: "0355426141",
  email: "1997detailingninhthuan@gmail.com",
  hours: "08:00 – 18:00 (Thứ 2 – Chủ Nhật)",
  facebookUrl: "https://www.facebook.com/1997detailing",
  zaloUrl: "https://zalo.me/0899199997",
  mapsQueryUrl:
    "https://www.google.com/maps/search/?api=1&query=121+Tr%E1%BA%A7n+Quang+Di%E1%BB%87u,+V%C4%83n+H%E1%BA%A3i,+Phan+Rang+-+Th%C3%A1p+Ch%C3%A0m,+Ninh+Thu%E1%BA%ADn",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=121%20Tr%E1%BA%A7n%20Quang%20Di%E1%BB%87u,%20Phan%20Rang%20-%20Th%C3%A1p%20Ch%C3%A0m,%20Ninh%20Thu%E1%BA%ADn&t=&z=16&ie=UTF8&iwloc=&output=embed",
  ratingSummary: "100% khách hàng đề xuất",
  followersSummary: "4.3K+ người theo dõi",
};

export interface NavItem {
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Trang chủ", href: "/" },
  { label: "Giới thiệu", href: "/gioi-thieu" },
  { label: "Sản phẩm", href: "/san-pham" },
  { label: "Dịch vụ", href: "/dich-vu" },
  { label: "Xe thi công", href: "/xe-thi-cong" },
  { label: "Tin tức", href: "/tin-tuc" },
  { label: "Liên hệ", href: "/lien-he" },
];

export interface PartnerBrand {
  name: string;
  slug: string;
  specialty: string;
  origin: string;
  isStorefrontFeatured?: boolean;
}

export const PARTNER_BRANDS: PartnerBrand[] = [
  { name: "3M", slug: "3M", specialty: "Phim cách nhiệt Crystalline", origin: "USA", isStorefrontFeatured: true },
  { name: "LLumar", slug: "LLumar", specialty: "Phim cách nhiệt chính hãng", origin: "USA", isStorefrontFeatured: true },
  { name: "BRAVIGO", slug: "BRAVIGO", specialty: "Màn hình Android & 360", origin: "Tech", isStorefrontFeatured: true },
  { name: "ICAR", slug: "ICAR", specialty: "Màn hình, Camera, TPMS", origin: "Vietnam", isStorefrontFeatured: true },
  { name: "FOCAL", slug: "FOCAL", specialty: "Loa Hi-Res ô tô", origin: "France", isStorefrontFeatured: true },
  { name: "HELIX", slug: "HELIX", specialty: "DSP & Subwoofer", origin: "Germany", isStorefrontFeatured: true },
  { name: "MAESTRO", slug: "MAESTRO", specialty: "Âm thanh & Cách âm", origin: "Audio", isStorefrontFeatured: true },
  { name: "VOLTRONIC", slug: "VOLTRONIC", specialty: "Phụ gia & Chăm sóc xe", origin: "Germany", isStorefrontFeatured: true },
  { name: "LENSO", slug: "LENSO", specialty: "Mâm đúc thể thao", origin: "Thailand", isStorefrontFeatured: true },
  { name: "ZESTECH", slug: "ZESTECH", specialty: "Màn hình & Android Box", origin: "Global" },
  { name: "VIETMAP", slug: "VIETMAP", specialty: "Camera hành trình & Dẫn đường", origin: "Vietnam" },
  { name: "X-LIGHT", slug: "X-LIGHT", specialty: "Bi-LED & Bi Gầm tăng sáng", origin: "Lighting" },
  { name: "GTR", slug: "GTR", specialty: "Giải pháp tăng sáng", origin: "Lighting" },
  { name: "HENVVEI", slug: "HENVVEI", specialty: "Bi Laser cao cấp", origin: "Lighting" },
  { name: "70mai", slug: "70mai", specialty: "Camera hành trình 4K", origin: "Smart" },
  { name: "WINCA", slug: "WINCA", specialty: "Màn hình ô tô thông minh", origin: "Tech" },
  { name: "GBA", slug: "GBA", specialty: "Màn hình liền khối VF3", origin: "EV Tech" },
];

export const HERO_SLIDES = [
  {
    id: "studio-ev",
    badge: "1997 DETAILING • PHAN RANG - NINH THUẬN",
    title: "NÂNG CẤP & CHĂM SÓC XE CHUẨN STUDIO",
    subtitle:
      "Chuyên đồ chơi xe hơi, nâng cấp VinFast VF3 & xe gia đình, độ đèn Bi-LED, màn hình Android 360, phim cách nhiệt 3M/LLumar và PPF bảo vệ sơn zin.",
    highlights: [
      "Thi công giắc zin 100% – An toàn hệ thống điện",
      "Phòng thi công kín chuẩn Detailing Studio",
      "Bảo hành điện tử chính hãng từ 2 – 10 năm",
    ],
    ctaPrimary: { label: "Đặt lịch tư vấn ngay", href: "/lien-he" },
    ctaSecondary: { label: "Xem xe đã thi công", href: "/xe-thi-cong" },
    image: "/images/hero-studio.jpg",
    alt: "Không gian xưởng nâng cấp và chăm sóc xe 1997 Detailing Ninh Thuận",
  },
  {
    id: "lighting-ppf",
    badge: "CÔNG NGHỆ ÁNH SÁNG & BẢO VỆ SƠN",
    title: "ĐỘ ĐÈN BI-LED LASER & DÁN PPF CAO CẤP",
    subtitle:
      "Khắc phục ánh sáng yếu khi đi đêm đường trường Quốc lộ 1A với X-Light, GTR, Henvvei kết hợp PPF tự phục hồi vết xước và Ceramic siêu bóng.",
    highlights: [
      "Mặt cắt pha/cos sắc nét – Không gây chói xe đối diện",
      "Cân chỉnh tiêu cự bằng máy chuyên dụng",
      "PPF TPU chống đá văng, ố vàng vùng nắng gió",
    ],
    ctaPrimary: { label: "Khám phá Đèn tăng sáng", href: "/san-pham?category=den-tang-sang" },
    ctaSecondary: { label: "Tìm hiểu dịch vụ PPF", href: "/dich-vu" },
    image: "/images/hero-headlight.jpg",
    alt: "Đèn Bi-LED Projector tăng sáng và sơn xe phủ bóng tại 1997 Detailing",
  },
  {
    id: "cockpit-audio",
    badge: "CÔNG NGHỆ KHOANG LÁI & HI-RES AUDIO",
    title: "MÀN HÌNH ANDROID 360 & ÂM THANH FOCAL - HELIX",
    subtitle:
      "Nâng tầm trải nghiệm lái với Bravigo, ICAR, Zestech, GBA liền khối cho VF3 cùng cấu hình âm thanh DSP Focal / Helix / Maestro chuẩn phòng thu.",
    highlights: [
      "Camera 360 độ toàn cảnh – Xóa điểm mù khi vào hẻm",
      "Cảnh báo tốc độ & camera phạt nguội Vietmap",
      "Lắp đặt âm thanh căn chỉnh DSP theo gu nghe nhạc",
    ],
    ctaPrimary: { label: "Xem Màn hình & Android Box", href: "/san-pham?category=man-hinh-android" },
    ctaSecondary: { label: "Cấu hình Âm thanh ô tô", href: "/san-pham?category=am-thanh-o-to" },
    image: "/images/hero-cockpit.jpg",
    alt: "Màn hình Android kèm camera 360 và hệ thống loa ô tô cao cấp",
  },
  {
    id: "detailing-care",
    badge: "CHĂM SÓC XE CHUYÊN SÂU TẠI PHAN RANG",
    title: "PHIM CÁCH NHIỆT 3M - LLUMAR & CERAMIC 9H",
    subtitle:
      "Giải pháp chống nóng triệt để dưới nắng Ninh Thuận: cản đến 99% tia UV và tia hồng ngoại, kết hợp phủ gầm chống rỉ sét muối biển.",
    highlights: [
      "Đo kiểm thông số cản nhiệt bằng máy chuyên dụng",
      "Phòng dán phim sạch bụi tiêu chuẩn",
      "Dung dịch chăm sóc & phụ gia Voltronic Germany",
    ],
    ctaPrimary: { label: "Xem bảng giá Phim cách nhiệt", href: "/san-pham?category=phim-cach-nhiet" },
    ctaSecondary: { label: "Nhận báo giá theo dòng xe", href: "/lien-he" },
    image: "/images/service-ppf.jpg",
    alt: "Kỹ thuật viên 1997 Detailing dán phim bảo vệ sơn PPF và phủ Ceramic",
  },
];

export const TRUST_PILLARS = [
  {
    title: "Vị trí thuận tiện",
    desc: "Mặt tiền 121 Trần Quang Diệu, P. Văn Hải, TP. Phan Rang – Tháp Chàm, bãi đỗ rộng rãi, ra vào thoải mái.",
    icon: "MapPin",
  },
  {
    title: "Chính hãng & Minh bạch",
    desc: "Đại lý ủy quyền 3M, LLumar, Bravigo, ICAR, Focal, Helix, X-Light, Zestech. Báo giá rõ ràng trước thi công.",
    icon: "ShieldCheck",
  },
  {
    title: "Kỹ thuật chuẩn xác",
    desc: "Đội ngũ kỹ thuật viên chuyên sâu điện – âm thanh – detailing. Thi công giắc zin, bảo toàn bảo hành hãng.",
    icon: "Wrench",
  },
  {
    title: "Hậu mãi tận tâm",
    desc: "Hỗ trợ kiểm tra định kỳ, bảo hành điện tử nhanh chóng và tư vấn kỹ thuật trực tiếp qua Hotline/Zalo.",
    icon: "Headphones",
  },
] as const;

export const POLICY_LINKS = [
  { label: "Chính sách bảo hành điện tử", href: "/chinh-sach#bao-hanh" },
  { label: "Cam kết lắp đặt chuẩn zin 100%", href: "/chinh-sach#lap-dat" },
  { label: "Chính sách đổi trả & hoàn thiện", href: "/chinh-sach#doi-tra" },
  { label: "Bảo mật thông tin khách hàng", href: "/chinh-sach#bao-mat" },
];
