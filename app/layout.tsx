import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MessengerButton } from "@/components/ui/MessengerButton";

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    template: "%s | Speak with Joy",
    default: "Speak with Joy - Coaching Tiếng Anh Cá Nhân Hóa",
  },
  description:
    "Học tiếng Anh để nói được, nói đúng, nói hay và nói có cảm xúc. Phá vỡ rào cản ngôn ngữ với Coach Ngọc Mỹ.",
  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: "https://speakwithjoy.vn",
    siteName: "Speak with Joy",
    title: "Speak with Joy - Coaching Tiếng Anh Cá Nhân Hóa",
    description:
      "Học tiếng Anh để nói được, nói đúng, nói hay và nói có cảm xúc. Phá vỡ rào cản ngôn ngữ với Coach Ngọc Mỹ.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className="scroll-smooth">
      <body
        className={`${playfairDisplay.variable} ${inter.variable} antialiased`}
      >
        <Header />
        <main>{children}</main>
        <Footer />
        <MessengerButton />
      </body>
    </html>
  );
}
