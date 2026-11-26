"use client";

import { useState, FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { ROOM_CATEGORIES, getWhatsAppUrl } from "@/data/resort";

const SLIDES = [
  {
    src: "/images/villa/suit.jpeg",
    alt: "GrandLivet Resort Wayanad luxury villa facade",
    title: "GrandLivet Boutique Retreat",
    subtitle: "Vythiri, Wayanad",
  },
  {
    src: "/images/villa/bed.jpeg",
    alt: "Premium Single Studio Villa king bed",
    title: "Premium Single Studio Villa",
    subtitle: "Private Mountain Balcony",
  },
  {
    src: "/images/suite/interior1.jpeg",
    alt: "Premium Suite Rooms lounge space",
    title: "Premium Suite Rooms",
    subtitle: "Spacious Family Comfort",
  },
  {
    src: "/images/villa/view.jpeg",
    alt: "Scenic Wayanad hills view from balcony",
    title: "Wayanad Valley Views",
    subtitle: "Misty Morning Horizons",
  },
];

export function BookingOnlineBar() {
  const [slideIndex, setSlideIndex] = useState(0);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [roomSlug, setRoomSlug] = useState(ROOM_CATEGORIES[0].slug);
  const [guests, setGuests] = useState("2 Adults");

  const activeSlide = SLIDES[slideIndex];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const room =
      ROOM_CATEGORIES.find((r) => r.slug === roomSlug)?.name ||
      "Resort Room";
    const msg = [
      "Hello GrandLivet Resort Wayanad, I would like to check room availability:",
      `• Room Preference: ${room}`,
      `• Check-In Date: ${checkIn || "Flexible"}`,
      `• Check-Out Date: ${checkOut || "Flexible"}`,
      `• Guests: ${guests}`,
    ].join("\n");

    window.open(getWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
  };

  return (
    <section
      aria-label="Resort Highlights and Online Booking"
      className="relative z-20 -mt-20 sm:-mt-32 lg:-mt-56 px-4 sm:px-6"
    >
      <div className="mx-auto max-w-[1140px] grid grid-cols-1 lg:grid-cols-12 shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
        {/* Left: Photo Carousel (matches HotelHub hero overlap carousel) */}
        <div className="lg:col-span-7 relative min-h-[300px] sm:min-h-[380px] bg-[#1D1D1D] overflow-hidden group">
          <Image
            src={activeSlide.src}
            alt={activeSlide.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 660px"
            className="object-cover transition-transform duration-700"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"
            aria-hidden="true"
          />
          <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#D5E5D1] mb-1">
                {activeSlide.subtitle}
              </p>
              <h2 className="font-serif-display text-2xl sm:text-3xl font-semibold text-white">
                {activeSlide.title}
              </h2>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                aria-label="Previous resort photo"
                onClick={() =>
                  setSlideIndex((i) => (i - 1 + SLIDES.length) % SLIDES.length)
                }
                className="w-10 h-10 bg-black/60 border border-white/25 text-white flex items-center justify-center hover:bg-[#52614E] transition-colors cursor-pointer"
              >
                &larr;
              </button>
              <button
                type="button"
                aria-label="Next resort photo"
                onClick={() => setSlideIndex((i) => (i + 1) % SLIDES.length)}
                className="w-10 h-10 bg-black/60 border border-white/25 text-white flex items-center justify-center hover:bg-[#52614E] transition-colors cursor-pointer"
              >
                &rarr;
              </button>
            </div>
          </div>
        </div>

        {/* Right: Booking Online Card (#232323 exact HotelHub style) */}
        <div className="lg:col-span-5 bg-[#232323] p-7 sm:p-10 flex flex-col justify-center">
          <h3 className="font-serif-display text-2xl sm:text-[30px] font-semibold text-white text-center mb-6">
            Booking Online
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="hero-checkin"
                  className="block text-xs uppercase tracking-wider text-[#D5E5D1] mb-1.5"
                >
                  Check-In
                </label>
                <input
                  id="hero-checkin"
                  type="date"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="w-full h-12 px-3 bg-[#1A1A1A] border border-white/20 text-white text-sm focus:border-[#D5E5D1] focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="hero-checkout"
                  className="block text-xs uppercase tracking-wider text-[#D5E5D1] mb-1.5"
                >
                  Check-Out
                </label>
                <input
                  id="hero-checkout"
                  type="date"
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="w-full h-12 px-3 bg-[#1A1A1A] border border-white/20 text-white text-sm focus:border-[#D5E5D1] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="hero-room"
                  className="block text-xs uppercase tracking-wider text-[#D5E5D1] mb-1.5"
                >
                  Room Category
                </label>
                <select
                  id="hero-room"
                  value={roomSlug}
                  onChange={(e) => setRoomSlug(e.target.value)}
                  className="w-full h-12 px-3 bg-[#1A1A1A] border border-white/20 text-white text-sm focus:border-[#D5E5D1] focus:outline-none"
                >
                  {ROOM_CATEGORIES.map((room) => (
                    <option key={room.slug} value={room.slug}>
                      {room.shortName}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="hero-guests"
                  className="block text-xs uppercase tracking-wider text-[#D5E5D1] mb-1.5"
                >
                  Guests
                </label>
                <select
                  id="hero-guests"
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="w-full h-12 px-3 bg-[#1A1A1A] border border-white/20 text-white text-sm focus:border-[#D5E5D1] focus:outline-none"
                >
                  <option value="1 Adult">1 Adult</option>
                  <option value="2 Adults">2 Adults</option>
                  <option value="2 Adults, 1 Child">2 Adults, 1 Child</option>
                  <option value="3 Adults">3 Adults</option>
                  <option value="4 Guests (Family)">4 Guests (Family)</option>
                </select>
              </div>
            </div>

            <button type="submit" className="hh-btn w-full mt-2">
              Check Availability via WhatsApp
            </button>
          </form>

          <p className="mt-4 text-center text-xs text-white/60">
            Check-In: 2:00 PM &bull; Check-Out: 11:00 AM &bull;{" "}
            <Link
              href={`/rooms/${roomSlug}`}
              className="text-[#D5E5D1] hover:underline"
            >
              View Room Details
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
