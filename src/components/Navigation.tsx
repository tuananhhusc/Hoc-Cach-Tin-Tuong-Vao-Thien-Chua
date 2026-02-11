"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Heart, Menu, X } from "lucide-react";
import { useTheme } from "next-themes";
import { ThemeToggle } from "@/components/ThemeToggle";

const chapters = [
  { href: "/introduction", label: "Dẫn Nhập" },
  { href: "/theology", label: "Nền Tảng Đức Tin" },
  { href: "/suffering", label: "Đau Khổ & Im Lặng" },
  { href: "/psychology", label: "Tâm Lý & Chữa Lành" },
  { href: "/witnesses", label: "Các Chứng Nhân" },
  { href: "/praxis", label: "Thực Hành Tâm Linh" },
];

export default function Navigation() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const isDark = mounted && resolvedTheme === "dark";

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-300 border-b border-gold/10 ${scrolled ? "bg-alabaster/95 backdrop-blur-md shadow-sm" : "bg-alabaster/80 backdrop-blur-sm"
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-14 sm:h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 mr-2 flex-shrink-0 group z-50 relative" onClick={() => setIsOpen(false)}>
              <Heart className="w-4 h-4 sm:w-5 sm:h-5 text-gold group-hover:scale-110 transition-transform duration-300" />
              <div className="flex flex-col">
                <div className="flex flex-row items-center gap-1 font-heading text-royal text-xs sm:text-base font-bold tracking-wide leading-none group-hover:text-royal-light transition-colors hidden sm:flex">
                  <span>TIN TƯỞNG</span>
                  <Heart className="w-3 h-3 sm:w-4 sm:h-4 text-red-500 fill-red-500 animate-pulse" />
                  <span>THIÊN CHÚA</span>
                </div>
                <div className="flex items-center gap-1 font-heading text-royal text-sm font-bold tracking-wide leading-none group-hover:text-royal-light transition-colors sm:hidden">
                  <span>TIN TƯỞNG</span>
                  <Heart className="w-3 h-3 text-red-500 fill-red-500 animate-pulse" />
                </div>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-4 flex-1 justify-center">
              <nav>
                <ul className="flex items-center gap-1">
                  {chapters.map((ch) => {
                    const isActive = pathname === ch.href;
                    return (
                      <li key={ch.href}>
                        <Link
                          href={ch.href}
                          className={`block px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-300 ${isActive
                            ? "bg-royal shadow-sm"
                            : "hover:bg-royal/5 hover:shadow-sm"
                            }`}
                          style={{
                            color: isActive
                              ? "#ffffff"
                              : isDark ? "rgba(255,255,255,0.8)" : "#374151",
                          }}
                        >
                          {ch.label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            </div>

            {/* Desktop Theme Toggle */}
            <div className="hidden md:block">
              <ThemeToggle />
            </div>

            {/* Mobile Actions */}
            <div className="flex items-center gap-2 md:hidden">
              <ThemeToggle />
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 -mr-2 text-royal dark:text-gold focus:outline-none"
                aria-label="Toggle menu"
              >
                {isOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-alabaster/95 dark:bg-midnight/95 backdrop-blur-xl transition-all duration-300 md:hidden flex flex-col justify-center items-center ${isOpen ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
          }`}
      >
        <nav className="w-full px-8">
          <ul className="flex flex-col gap-6 text-center">
            {chapters.map((ch, idx) => {
              const isActive = pathname === ch.href;
              return (
                <li
                  key={ch.href}
                  className={`transition-all duration-500 ${isOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                    }`}
                  style={{ transitionDelay: `${idx * 50}ms` }}
                >
                  <Link
                    href={ch.href}
                    onClick={() => setIsOpen(false)}
                    className="font-heading text-2xl font-bold block py-2"
                    style={{
                      color: isActive
                        ? "var(--color-royal)"
                        : isDark ? "rgba(255,255,255,0.7)" : "#374151",
                    }}
                  >
                    {ch.label}
                    {isActive && (
                      <div className="w-12 h-1 bg-gold mx-auto mt-2 rounded-full" />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="absolute bottom-10 left-0 right-0 text-center">
          <p className="text-xs text-charcoal/40 dark:text-white/30 italic font-heading">
            Học Cách Tin Tưởng Vào Thiên Chúa
            <br />
            2026
          </p>
        </div>
      </div>
    </>
  );
}
