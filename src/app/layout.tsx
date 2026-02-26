'use client';

import "./globals.css";
import Link from "next/link";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "หน้าแรก",  href: "/" },
  { label: "ประวัติ",   href: "/History" },
  { label: "นิทรรศการ", href: "/Exhibition" },
  { label: "ติดต่อเรา", href: "/Contact" },
];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 768) setMenuOpen(false); };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <>
      {/* ── TOPBAR ── hides on scroll */}
      <div
        className="w-full bg-[#0B2B4A] text-[10px] tracking-[0.25em] uppercase
                   text-white/35 flex justify-between items-center px-10
                   transition-all duration-500 overflow-hidden"
        style={{
          maxHeight: scrolled ? "0px" : "36px",
          paddingTop: scrolled ? "0" : "8px",
          paddingBottom: scrolled ? "0" : "8px",
          opacity: scrolled ? 0 : 1,
        }}
      >
        <span className="text-[#C9A84C]/80 font-medium">ศูนย์ศิลปาชีพบางไทร</span>
        <span className="hidden md:block">Bang Sai Arts &amp; Crafts Centre — อ.บางไทร จ.พระนครศรีอยุธยา</span>
      </div>

      {/* ── NAVBAR ── */}
      <nav
        className={`w-full sticky top-0 z-50 transition-all duration-400
          ${scrolled
            ? "bg-white/97 shadow-[0_4px_32px_rgba(0,0,0,0.1)] backdrop-blur-md py-3"
            : "bg-white/85 backdrop-blur-md shadow-[0_1px_0_rgba(201,168,76,0.15)] py-4"
          }`}
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center px-8 md:px-10">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 no-underline group flex-shrink-0">
            <span
              className="w-8 h-8 border border-[#C9A84C] flex items-center justify-center
                         text-[#C9A84C] text-sm transition-all duration-300
                         group-hover:bg-[#C9A84C] group-hover:text-white"
              style={{ fontFamily: "'Cinzel', serif" }}
            >
              ✦
            </span>
            <div className="flex flex-col leading-none">
              <span
                className="text-[13px] tracking-[0.18em] text-[#0B2B4A] font-semibold"
                style={{ fontFamily: "'Cinzel', serif" }}
              >
                SILPACHIP
              </span>
              <span className="text-[9px] tracking-[0.1em] text-[#1A1A2E]/30 uppercase mt-0.5">
                Bang Sai Centre
              </span>
            </div>
          </Link>

          {/* Desktop Links */}
          <ul className="hidden md:flex gap-9 list-none m-0 p-0">
            {navLinks.map(({ label, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="relative text-[11px] tracking-[0.2em] uppercase font-medium
                             text-[#1A1A2E]/55 no-underline transition-colors duration-300
                             hover:text-[#C9A84C]
                             after:content-[''] after:absolute after:left-0 after:-bottom-1
                             after:w-0 after:h-px after:bg-[#C9A84C]
                             after:transition-all after:duration-300 hover:after:w-full"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Desktop CTA */}
          <Link
            href="/Contact"
            className="hidden md:inline-flex items-center gap-2
                       text-[10px] tracking-[0.22em] uppercase font-medium
                       border border-[#C9A84C] text-[#C9A84C] px-5 py-2.5
                       no-underline transition-all duration-300
                       hover:bg-[#C9A84C] hover:text-white
                       hover:shadow-[0_4px_16px_rgba(201,168,76,0.28)]"
          >
            เข้าชม <span className="text-[8px]">→</span>
          </Link>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden flex flex-col gap-1.5 p-2 cursor-pointer bg-transparent border-none"
            aria-label="Toggle menu"
          >
            <span className={`block w-5 h-px bg-[#0B2B4A] transition-all duration-300 origin-center
              ${menuOpen ? "rotate-45 translate-y-[7px]" : ""}`} />
            <span className={`block w-5 h-px bg-[#0B2B4A] transition-all duration-300
              ${menuOpen ? "opacity-0 scale-x-0" : ""}`} />
            <span className={`block w-5 h-px bg-[#0B2B4A] transition-all duration-300 origin-center
              ${menuOpen ? "-rotate-45 -translate-y-[7px]" : ""}`} />
          </button>
        </div>

        {/* Mobile Dropdown */}
        <div className={`md:hidden overflow-hidden transition-all duration-400
          ${menuOpen ? "max-h-[320px] opacity-100" : "max-h-0 opacity-0"}`}>
          <div className="bg-white border-t border-[#C9A84C]/10 px-8 py-4 flex flex-col gap-0">
            {navLinks.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="text-[11px] tracking-[0.2em] uppercase text-[#1A1A2E]/55
                           no-underline py-3.5 border-b border-[#C9A84C]/08 last:border-0
                           hover:text-[#C9A84C] transition-colors duration-200"
              >
                {label}
              </Link>
            ))}
            <Link
              href="/Contact"
              onClick={() => setMenuOpen(false)}
              className="mt-3 text-center text-[10px] tracking-[0.22em] uppercase
                         border border-[#C9A84C] text-[#C9A84C] py-3 no-underline
                         hover:bg-[#C9A84C] hover:text-white transition-all duration-250"
            >
              เข้าชม →
            </Link>
          </div>
        </div>
      </nav>
    </>
  );
}

function Footer() {
  return (
    <footer className="bg-[#0B2B4A]">

      {/* Gold gradient top line */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent opacity-35" />

      <div className="max-w-7xl mx-auto px-10 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">

          {/* Brand */}
          <div className="md:col-span-4">
            <Link href="/" className="flex items-center gap-3 no-underline mb-5 group">
              <span
                className="w-9 h-9 border border-[#C9A84C]/55 flex items-center justify-center
                           text-[#C9A84C] text-base transition-all duration-300
                           group-hover:border-[#C9A84C] group-hover:bg-[#C9A84C]/10"
                style={{ fontFamily: "'Cinzel', serif" }}
              >
                ✦
              </span>
              <div className="flex flex-col leading-none">
                <span
                  className="text-[14px] tracking-[0.18em] text-white font-semibold"
                  style={{ fontFamily: "'Cinzel', serif" }}
                >
                  SILPACHIP
                </span>
                <span className="text-[9px] tracking-[0.1em] text-white/22 uppercase mt-0.5">
                  Bang Sai Arts &amp; Crafts
                </span>
              </div>
            </Link>

            <p className="text-[12.5px] text-white/32 leading-[2] max-w-[230px] mb-6">
              แหล่งอนุรักษ์และส่งเสริมงานศิลปหัตถกรรมไทย สืบสานภูมิปัญญาท้องถิ่นสู่คนรุ่นใหม่
            </p>

            {/* Social icons */}
            <div className="flex gap-2.5">
              {["FB", "IG", "YT"].map((s) => (
                <span
                  key={s}
                  className="w-8 h-8 border border-white/10 flex items-center justify-center
                             text-[9px] tracking-wider text-white/22 cursor-pointer
                             hover:border-[#C9A84C]/50 hover:text-[#C9A84C]
                             transition-all duration-250"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          {/* Spacer */}
          <div className="hidden md:block md:col-span-1" />

          {/* Nav */}
          <div className="md:col-span-2">
            <h4 className="text-[9px] tracking-[0.4em] uppercase text-[#C9A84C]/60 mb-6
                           flex items-center gap-3">
              <span className="w-4 h-px bg-[#C9A84C]/40" />เมนู
            </h4>
            <ul className="flex flex-col gap-3.5 list-none p-0">
              {navLinks.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-[12.5px] text-white/32 no-underline
                               hover:text-[#C9A84C] transition-colors duration-250
                               flex items-center gap-2 group"
                  >
                    <span className="w-0 h-px bg-[#C9A84C] transition-all duration-250 group-hover:w-3" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-5">
            <h4 className="text-[9px] tracking-[0.4em] uppercase text-[#C9A84C]/60 mb-6
                           flex items-center gap-3">
              <span className="w-4 h-px bg-[#C9A84C]/40" />ติดต่อ
            </h4>
            <ul className="flex flex-col gap-5 list-none p-0">
              {[
                { icon: "📍", label: "ที่อยู่",    text: "ต.ช้างใหญ่ อ.บางไทร จ.พระนครศรีอยุธยา 13290" },
                { icon: "📞", label: "โทรศัพท์",  text: "035-xxxxxx" },
                { icon: "✉️", label: "อีเมล",      text: "info@silpachip.th" },
              ].map(({ icon, label, text }) => (
                <li key={label} className="flex items-start gap-3">
                  <span className="text-[13px] mt-0.5 flex-shrink-0">{icon}</span>
                  <div>
                    <div className="text-[9px] tracking-[0.2em] uppercase text-[#C9A84C]/45 mb-0.5">
                      {label}
                    </div>
                    <div className="text-[12.5px] text-white/32">{text}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-white/[0.07]
                        flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-[10.5px] text-white/18 tracking-[0.1em]">
            © {new Date().getFullYear()} ศูนย์ศิลปาชีพบางไทร — All rights reserved
          </p>
          <p className="text-[9px] tracking-[0.3em] uppercase text-[#C9A84C]/25">
            Arts · Crafts · Heritage
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th" className="light">
      <head>
        <meta name="color-scheme" content="light" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400&family=Noto+Sans+Thai:wght@300;400;500;600&family=Cinzel:wght@400;600&display=swap"
          rel="stylesheet"
          
        />
      </head>
      <body
        style={{ fontFamily: "'Noto Sans Thai', sans-serif" }}
        className="bg-[#F7F4EF] text-[#1A1A2E] antialiased"
        
>
      
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}