import type { Metadata } from "next";
import { Be_Vietnam_Pro, Montserrat } from "next/font/google";
import "./globals.css";
import { BookingProvider } from "@/components/BookingProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SITE_INFO } from "@/data/site";

const beVietnam = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-be-vietnam",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin", "vietnamese"],
  weight: ["600", "700", "800", "900"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: SITE_INFO.brandFull,
    template: "%s | 1997 Detailing & Accessories Ninh Thuận",
  },
  description:
    "1997 Detailing & Accessories (121 Trần Quang Diệu, Phan Rang - Tháp Chàm, Ninh Thuận) – Trung tâm nâng cấp đồ chơi xe hơi, phim cách nhiệt 3M/LLumar, độ đèn Bi-LED, màn hình Android Bravigo/ICAR/GBA, âm thanh Focal/Helix, PPF & Ceramic.",
  keywords: [
    "1997 Detailing",
    "chăm sóc xe Phan Rang",
    "đồ chơi xe hơi Ninh Thuận",
    "phim cách nhiệt 3M Ninh Thuận",
    "độ đèn Bi LED Phan Rang",
    "màn hình Android ô tô Ninh Thuận",
    "nâng cấp VinFast VF3",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${beVietnam.variable} ${montserrat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#090a0d] text-[#f8fafc] studio-grid-bg">
        <BookingProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </BookingProvider>
      </body>
    </html>
  );
}
