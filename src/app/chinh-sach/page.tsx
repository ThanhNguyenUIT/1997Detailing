import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, Wrench, RefreshCw, Lock } from "lucide-react";
import { SITE_INFO } from "@/data/site";

export const metadata: Metadata = {
  title: "Chính sách & Cam kết",
  description:
    "Chính sách bảo hành điện tử, cam kết lắp đặt giắc zin an toàn điện, chính sách đổi trả và bảo mật thông tin tại 1997 Detailing & Accessories Ninh Thuận.",
};

export default function PoliciesPage() {
  const sections = [
    {
      id: "bao-hanh",
      icon: <ShieldCheck className="h-6 w-6 text-emerald-400" />,
      title: "1. Chính sách bảo hành điện tử chính hãng",
      points: [
        "Phim cách nhiệt 3M & LLumar bảo hành điện tử lên đến 10 năm các lỗi bong tróc, rạn nứt, bay màu hay loang quang học.",
        "Đèn tăng sáng Bi-LED, Bi Laser, Bi Gầm (X-Light, Titan, GTR, Henvvei) bảo hành 24 – 36 tháng 1 đổi 1 theo chính sách hãng.",
        "Màn hình Android, Android Box & Camera hành trình (Bravigo, ICAR, Zestech, Vietmap, 70mai) bảo hành 12 – 36 tháng kèm hỗ trợ cập nhật phần mềm trọn đời.",
      ],
    },
    {
      id: "lap-dat",
      icon: <Wrench className="h-6 w-6 text-[#e11d2e]" />,
      title: "2. Cam kết lắp đặt chuẩn giắc zin – An toàn hệ thống điện",
      points: [
        "100% thiết bị điện tử sử dụng bộ dây giắc chuyển plug-and-play theo đúng model xe, không cắt trích dây nguồn nguyên bản.",
        "Mọi đường dây bổ sung (đèn tăng sáng, sub gầm, amply DSP) đều đi bọc ống chống cháy và trang bị cầu chì bảo vệ riêng.",
        "Kiểm tra không báo lỗi taplo, đảm bảo an toàn cho cả xe động cơ đốt trong lẫn xe điện thế hệ mới (VinFast VF3, hybrid...).",
      ],
    },
    {
      id: "doi-tra",
      icon: <RefreshCw className="h-6 w-6 text-[#eab308]" />,
      title: "3. Chính sách kiểm tra & hỗ trợ sau thi công",
      points: [
        "Khách hàng kiểm tra thực tế ánh sáng, độ nét camera, thông số phim cách nhiệt và độ hoàn thiện bề mặt sơn ngay tại xưởng trước khi nhận xe.",
        "Hỗ trợ căn chỉnh lại đèn, vệ sinh bảo dưỡng lớp phủ Ceramic / kiểm tra mép PPF sau 48 giờ – 7 ngày hoàn toàn miễn phí.",
        "Đổi mới ngay nếu sản phẩm phát sinh lỗi kỹ thuật từ nhà sản xuất trong thời gian đầu sử dụng.",
      ],
    },
    {
      id: "bao-mat",
      icon: <Lock className="h-6 w-6 text-sky-400" />,
      title: "4. Bảo mật thông tin khách hàng",
      points: [
        "Thông tin họ tên, số điện thoại, biển số xe và lịch sử bảo hành chỉ phục vụ mục đích kích hoạt bảo hành điện tử và nhắc lịch chăm sóc xe định kỳ.",
        "1997 Detailing cam kết không chia sẻ hoặc mua bán dữ liệu khách hàng cho bất kỳ bên thứ ba nào.",
      ],
    },
  ];

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-10 sm:px-6">
      <div className="space-y-2">
        <span className="text-xs font-bold tracking-widest text-[#e11d2e] uppercase">
          Minh bạch &amp; Chuyên nghiệp
        </span>
        <h1 className="font-display text-3xl font-black text-white sm:text-4xl">
          Chính sách &amp; Cam kết tại 1997 Detailing
        </h1>
        <p className="text-sm text-slate-400">
          Áp dụng cho toàn bộ sản phẩm và dịch vụ thi công tại {SITE_INFO.address}.
        </p>
      </div>

      <div className="space-y-6">
        {sections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            className="scroll-mt-28 rounded-2xl border border-white/10 bg-[#111318] p-6 sm:p-8"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/5">
                {section.icon}
              </div>
              <h2 className="font-display text-xl font-extrabold text-white">
                {section.title}
              </h2>
            </div>

            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-300">
              {section.points.map((pt) => (
                <li key={pt} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#e11d2e]" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#141720] p-6">
        <p className="text-sm text-slate-300">
          Cần hỗ trợ bảo hành hoặc tra cứu gói đã thi công?
        </p>
        <Link
          href="/lien-he"
          className="rounded-xl bg-[#e11d2e] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#f43f5e]"
        >
          Liên hệ hỗ trợ ngay
        </Link>
      </div>
    </div>
  );
}
