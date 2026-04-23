"use client";

import React, { useEffect, useRef, useState } from "react";
import Button from "./ui/Button";
import { Link } from "react-router-dom";

const navItems = [
  { label: "Home", href: "#hero", type: "scroll" },
  { label: "About", href: "#about", type: "scroll" },
  // { label: "Programs", href: "/programs", type: "route" }, // ✅ changed
  { label: "Bootcamps", href: "#bootcamps", type: "scroll" },
  { label: "Testimonials", href: "#testimonials", type: "scroll" },
  { label: "Enrollment", href: "#enrollment", type: "scroll" },
];

export default function Navbar() {
  const [active, setActive] = useState("#hero");
  const [menuOpen, setMenuOpen] = useState(false);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const indicatorRef = useRef<HTMLSpanElement | null>(null);

  // Scrollspy (improved)
  useEffect(() => {
    const sections = navItems
      .map((item) => document.querySelector(item.href))
      .filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(`#${entry.target.id}`);
          }
        });
      },
      {
        rootMargin: "-40% 0px -50% 0px",
        threshold: 0,
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  // Indicator movement + resize fix
  const updateIndicator = () => {
    const index = navItems.findIndex((i) => i.href === active);
    const el = linkRefs.current[index];
    const container = containerRef.current;
    const indicator = indicatorRef.current;

    if (!el || !container || !indicator) return;

    const containerRect = container.getBoundingClientRect();
    const elRect = el.getBoundingClientRect();

    const left = elRect.left - containerRect.left;
    const width = elRect.width;

    indicator.style.transform = `translateX(${left}px)`;
    indicator.style.width = `${width}px`;
  };

  useEffect(() => {
    requestAnimationFrame(updateIndicator);
  }, [active]);

  useEffect(() => {
    window.addEventListener("resize", updateIndicator);
    return () => window.removeEventListener("resize", updateIndicator);
  }, [active]);

  const handleMobileNav = (href: string) => {
    setActive(href);
    setMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 md:px-10 py-4 md:py-5 flex items-center justify-between">
        {/* LOGO */}
        <div className="text-xl md:text-2xl font-black tracking-tighter">
          MTA Academy
        </div>

        {/* DESKTOP NAV */}
        <div
          ref={containerRef}
          className="hidden md:flex items-center gap-10 relative pb-1"
        >
         {navItems.map((item, i) => {
  if (item.type === "route") {
    return (
      <Link
        key={item.href}
        to={item.href}
        className="font-bold text-slate-600 hover:text-[#6200EE]"
      >
        {item.label}
      </Link>
    );
  }

  return (
    <a
      key={item.href}
      ref={(el) => (linkRefs.current[i] = el)}
      href={item.href}
      aria-current={active === item.href ? "page" : undefined}
      className={`font-bold transition-colors ${
        active === item.href
          ? "text-[#6200EE]"
          : "text-slate-600 hover:text-[#6200EE]"
      }`}
    >
      {item.label}
    </a>
  );
})}

          {/* Indicator */}
          <span
            ref={indicatorRef}
            className="absolute -bottom-1 left-0 h-[2px] bg-[#6200EE] transition-all duration-300 ease-out"
            style={{ width: 0, transform: "translateX(0px)" }}
          />
        </div>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-3">
          {/* Desktop CTA */}
<Link to="/enrollment" className="hidden md:inline-flex">
  <Button className="bg-[#6200EE] text-white hover:bg-[#3700B3]">
    Get Started
  </Button>
</Link>
          {/* Hamburger */}
          <button

            className="md:hidden flex flex-col justify-center items-center w-8 h-8 gap-[5px]"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            <span
              className={`block h-[2px] bg-slate-700 transition-all duration-300 ${
                menuOpen ? "w-6 rotate-45 translate-y-[7px]" : "w-6"
              }`}
            />
            <span
              className={`block h-[2px] bg-slate-700 transition-all duration-300 ${
                menuOpen ? "w-0 opacity-0" : "w-4"
              }`}
            />
            <span
              className={`block h-[2px] bg-slate-700 transition-all duration-300 ${
                menuOpen ? "w-6 -rotate-45 -translate-y-[7px]" : "w-6"
              }`}
            />
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          menuOpen ? "max-h-screen border-t border-slate-100" : "max-h-0"
        }`}
      >
        <div className="flex flex-col px-6 py-6 gap-5 bg-white/95">
          {navItems.map((item) => {
  if (item.type === "route") {
    return (
      <Link
        key={item.href}
        to={item.href}
        onClick={() => setMenuOpen(false)}
        className="font-bold text-base text-slate-600 hover:text-[#6200EE]"
      >
        {item.label}
      </Link>
    );
  }

  return (
    <a
      key={item.href}
      href={item.href}
      onClick={() => handleMobileNav(item.href)}
      className={`font-bold text-base transition-colors ${
        active === item.href
          ? "text-[#6200EE]"
          : "text-slate-600 hover:text-[#6200EE]"
      }`}
    >
      {item.label}
    </a>
  );
})}

          {/* Mobile CTA */}
<Link to="/enrollment">
  <Button className="w-full mt-2 bg-[#6200EE] text-white hover:bg-[#3700B3]">
    Get Started
  </Button>
</Link>
        </div>
      </div>
    </nav>
  );
}
