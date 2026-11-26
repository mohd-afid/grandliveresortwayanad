"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { getWhatsAppUrl, RESORT_INFO, ROOM_CATEGORIES } from "@/data/resort";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  {
    label: "Rooms",
    href: `/rooms/${ROOM_CATEGORIES[0].slug}`,
    children: ROOM_CATEGORIES.map((room) => ({
      label: room.name,
      href: `/rooms/${room.slug}`,
    })),
  },
  { label: "Nearby Places", href: "/nearby-places" },
  { label: "Contact Us", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [mobileRoomsOpen, setMobileRoomsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 70);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const isActive = (href: string, hasChildren?: boolean) => {
    if (hasChildren) return pathname.startsWith("/rooms/");
    return pathname === href;
  };

  return (
    <>
      <header
        className={`left-0 right-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "fixed bg-[#161616]/95 backdrop-blur-md shadow-[0_10px_25px_rgba(0,0,0,0.4)] border-b border-white/10"
            : "absolute bg-transparent border-b border-white/15"
        }`}
      >
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
          <div className="flex h-[84px] items-center justify-between gap-4">
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-3 shrink-0"
              aria-label={`${RESORT_INFO.fullName} Home`}
            >
              <Image
                src="/images/logo.png"
                alt={`${RESORT_INFO.fullName} Logo`}
                width={185}
                height={46}
                priority
                className="h-10 sm:h-11 w-auto object-contain"
              />
            </Link>

            {/* Desktop Navigation */}
            <nav
              aria-label="Primary Navigation"
              className="hidden lg:flex items-center gap-7"
            >
              <ul className="flex items-center gap-7 list-none m-0 p-0">
                {NAV_ITEMS.map((item) => {
                  const active = isActive(item.href, Boolean(item.children));
                  if (item.children) {
                    return (
                      <li key={item.label} className="hh-nav-dropdown py-6">
                        <Link
                          href={item.href}
                          className={`font-serif-display text-[15px] font-medium uppercase tracking-[0.06em] transition-colors inline-flex items-center gap-1.5 ${
                            active
                              ? "text-[#D5E5D1]"
                              : "text-white hover:text-[#D5E5D1]"
                          }`}
                        >
                          {item.label}
                          <svg
                            className="w-3.5 h-3.5 opacity-80"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                            aria-hidden="true"
                          >
                            <path
                              fillRule="evenodd"
                              d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                              clipRule="evenodd"
                            />
                          </svg>
                        </Link>
                        <div className="hh-nav-submenu">
                          {item.children.map((sub) => (
                            <Link
                              key={sub.href}
                              href={sub.href}
                              className={
                                pathname === sub.href
                                  ? "!bg-[#52614E] !text-white"
                                  : ""
                              }
                            >
                              {sub.label}
                            </Link>
                          ))}
                        </div>
                      </li>
                    );
                  }

                  return (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        className={`font-serif-display text-[15px] font-medium uppercase tracking-[0.06em] transition-colors ${
                          active
                            ? "text-[#D5E5D1]"
                            : "text-white hover:text-[#D5E5D1]"
                        }`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Right CTA & Mobile Toggle */}
            <div className="flex items-center gap-3">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-2 border border-white/80 px-6 py-2.5 font-serif-display text-[14px] font-medium uppercase tracking-[0.08em] text-white transition-all duration-300 hover:bg-white hover:text-[#52614E]"
              >
                <span>Book Now</span>
                <svg
                  className="w-3.5 h-3.5 -rotate-45"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 12h14m-7-7l7 7-7 7"
                  />
                </svg>
              </a>

              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                aria-label="Open menu"
                aria-expanded={drawerOpen}
                aria-controls="mobile-nav-drawer"
                className="lg:hidden inline-flex items-center justify-center w-11 h-11 border border-white/25 bg-white/10 text-white hover:bg-[#52614E] transition-colors"
              >
                <svg
                  className="w-6 h-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Overlay */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-[70] bg-black/70 backdrop-blur-xs lg:hidden"
          onClick={() => setDrawerOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Mobile Slide-Over Drawer */}
      <aside
        id="mobile-nav-drawer"
        aria-label="Mobile Navigation"
        aria-hidden={!drawerOpen}
        className={`fixed top-0 right-0 z-[80] h-full w-[min(340px,88vw)] bg-[#161616] border-l border-white/10 p-6 transition-transform duration-300 lg:hidden flex flex-col justify-between overflow-y-auto ${
          drawerOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div>
          <div className="flex items-center justify-between pb-5 border-b border-white/10">
            <Link
              href="/"
              onClick={() => setDrawerOpen(false)}
              className="flex items-center gap-2"
            >
              <Image
                src="/images/logo.png"
                alt={RESORT_INFO.fullName}
                width={150}
                height={38}
                className="h-9 w-auto object-contain"
              />
            </Link>
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Close menu"
              className="w-10 h-10 inline-flex items-center justify-center border border-white/20 text-white hover:bg-[#52614E] transition-colors"
            >
              ✕
            </button>
          </div>

          <ul className="mt-6 flex flex-col gap-1 list-none p-0">
            {NAV_ITEMS.map((item) => {
              if (item.children) {
                return (
                  <li key={item.label} className="border-b border-white/5 pb-1">
                    <button
                      type="button"
                      onClick={() => setMobileRoomsOpen((prev) => !prev)}
                      className="w-full flex items-center justify-between py-3 px-2 font-serif-display text-base uppercase tracking-wider text-white hover:text-[#D5E5D1]"
                    >
                      <span>{item.label}</span>
                      <span>{mobileRoomsOpen ? "−" : "+"}</span>
                    </button>
                    {mobileRoomsOpen && (
                      <ul className="pl-4 pb-2 flex flex-col gap-1 list-none">
                        {item.children.map((sub) => (
                          <li key={sub.href}>
                            <Link
                              href={sub.href}
                              onClick={() => setDrawerOpen(false)}
                              className={`block py-2 px-2 text-sm transition-colors ${
                                pathname === sub.href
                                  ? "text-[#D5E5D1] font-semibold"
                                  : "text-white/80 hover:text-white"
                              }`}
                            >
                              {sub.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              }
              return (
                <li key={item.label} className="border-b border-white/5">
                  <Link
                    href={item.href}
                    onClick={() => setDrawerOpen(false)}
                    className={`block py-3 px-2 font-serif-display text-base uppercase tracking-wider transition-colors ${
                      pathname === item.href
                        ? "text-[#D5E5D1]"
                        : "text-white hover:text-[#D5E5D1]"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="pt-6 border-t border-white/10 space-y-3">
          <p className="text-xs uppercase tracking-widest text-[#D5E5D1]">
            24/7 Reservations
          </p>
          <a
            href={RESORT_INFO.phonePrimaryHref}
            className="block text-sm text-white/90 hover:text-[#D5E5D1]"
          >
            {RESORT_INFO.phonePrimary}
          </a>
          <a
            href={RESORT_INFO.emailHref}
            className="block text-sm text-white/90 hover:text-[#D5E5D1] break-all"
          >
            {RESORT_INFO.email}
          </a>
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="hh-btn w-full mt-2 text-center"
          >
            Book on WhatsApp
          </a>
        </div>
      </aside>
    </>
  );
}
