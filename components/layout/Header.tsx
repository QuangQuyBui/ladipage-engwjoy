"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

const navItems = [
  { label: "Trang chủ", href: "/" },
  { label: "Coaching 1:1", href: "/coaching" },
  { label: "Thử thách 60 ngày", href: "/challenge" },
  { label: "Về Coach", href: "/about" },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-white/90 backdrop-blur-md shadow-[0_1px_8px_rgba(0,0,0,0.06)]"
          : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link
            href="/"
            className="font-heading text-xl md:text-2xl font-bold text-dusty-rose tracking-tight"
            onClick={() => setIsOpen(false)}
          >
            Speak with Joy
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="px-4 py-2 text-sm font-medium text-text-secondary hover:text-dusty-rose transition-colors duration-200 rounded-lg hover:bg-dusty-rose/5"
              >
                {item.label}
              </Link>
            ))}
            <Button href="https://forms.gle/FZsdCmbeENeQcubAA" external size="sm" className="ml-3">
              Đăng ký tư vấn lộ trình
            </Button>
          </nav>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden p-2 -mr-2 text-text-primary"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Đóng menu" : "Mở menu"}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={cn(
          "fixed inset-0 top-16 bg-white z-40 md:hidden transition-all duration-300",
          isOpen
            ? "opacity-100 translate-y-0"
            : "opacity-0 -translate-y-4 pointer-events-none"
        )}
      >
        <nav className="flex flex-col p-6 gap-2">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="py-3 px-4 text-lg font-medium text-text-primary hover:text-dusty-rose hover:bg-cream rounded-xl transition-colors"
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <div className="mt-4">
            <Button
              href="https://forms.gle/FZsdCmbeENeQcubAA"
              external
              fullWidth
              onClick={() => setIsOpen(false)}
            >
              Đăng ký tư vấn lộ trình
            </Button>
          </div>
        </nav>
      </div>
    </header>
  );
}
