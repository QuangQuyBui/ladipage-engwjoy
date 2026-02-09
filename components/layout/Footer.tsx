import Link from "next/link";
import { Facebook } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-text-primary text-white/80">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
          {/* Brand */}
          <div>
            <Link
              href="/"
              className="font-heading text-2xl font-bold text-dusty-rose-light"
            >
              Speak with Joy
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-white/60">
              Ngôn ngữ là sự kết nối nội tâm. Học tiếng Anh để nói đúng, nói
              hay và nói có cảm xúc.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white/40 mb-4">
              Điều hướng
            </h4>
            <nav className="flex flex-col gap-2">
              {[
                { label: "Trang chủ", href: "/" },
                { label: "Coaching 1:1", href: "/coaching" },
                { label: "Thử thách 60 ngày", href: "/challenge" },
                { label: "Về Coach", href: "/about" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm text-white/60 hover:text-dusty-rose-light transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white/40 mb-4">
              Kết nối
            </h4>
            <div className="flex gap-3">
              <a
                href="https://www.facebook.com/ngoc.bap"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-dusty-rose/30 transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://www.tiktok.com/@tienganhthuchoc"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-dusty-rose/30 transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.79a8.18 8.18 0 0 0 4.76 1.52v-3.4a4.85 4.85 0 0 1-1-.22z" />
                </svg>
              </a>
            </div>
            <div className="mt-6">
              <a
                href="https://forms.gle/FZsdCmbeENeQcubAA"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-dusty-rose-light hover:text-dusty-rose transition-colors"
              >
                Đăng ký tư vấn lộ trình →
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-white/10 text-center">
          <p className="text-xs text-white/40">
            © 2025 Speak with Joy by Coach Ngọc Mỹ. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
