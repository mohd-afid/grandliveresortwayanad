import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  CORE_SERVICES,
  NEARBY_PLACES,
  RESORT_AMENITIES,
  RESORT_INFO,
  ROOM_CATEGORIES,
  getWhatsAppUrl,
} from "@/data/resort";
import { BookingOnlineBar } from "@/components/BookingOnlineBar";
import { SectionTitle } from "@/components/SectionTitle";
import { ContactForm } from "@/components/ContactForm";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "GrandLivet Resort Wayanad | Luxury Mountain Resort in Vythiri",
  description:
    "Stay at GrandLivet Resort Wayanad in Settukunnu, Vythiri. Book private studio villas and spacious family suites with mountain view balconies, infinity pool, and complimentary buffet breakfast.",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  const hotelSchema = {
    "@context": "https://schema.org",
    "@type": "Hotel",
    name: RESORT_INFO.fullName,
    description:
      "3-star boutique mountain resort in Vythiri, Wayanad featuring studio villas, premium suites, infinity swimming pool, and restaurant.",
    url: RESORT_INFO.baseUrl,
    telephone: RESORT_INFO.phonePrimary,
    email: RESORT_INFO.email,
    priceRange: "₹6,999+",
    checkinTime: "14:00",
    checkoutTime: "11:00",
    starRating: {
      "@type": "Rating",
      ratingValue: "3",
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "6 Mail, Settukunnu, Dam Road, Valiyapara, Vengapally",
      addressLocality: "Vythiri, Wayanad",
      addressRegion: "Kerala",
      postalCode: "673575",
      addressCountry: "IN",
    },
    sameAs: [RESORT_INFO.instagramUrl, RESORT_INFO.googleShareUrl],
    image: `${RESORT_INFO.baseUrl}/images/villa/suit.jpeg`,
  };

  const marqueeItems = [
    "GrandLivet Resort Wayanad",
    "Vythiri Mountain Retreat",
    "Infinity Swimming Pool",
    "Private Studio Villas & Suites",
    "Complimentary Buffet Breakfast",
    "Near Banasura Sagar Dam",
  ];

  return (
    <>
      <JsonLd data={hotelSchema} />

      {/* 1. HERO SECTION (mirrors HotelHub post-10037 full-bleed dark luxury hero) */}
      <section className="relative min-h-[82vh] lg:min-h-[92vh] flex items-center pt-36 pb-36 sm:pb-52 lg:pb-72 bg-[#161616] overflow-hidden">
        <Image
          src="/images/villa/suit.jpeg"
          alt="GrandLivet Resort Wayanad luxury villa nestled in Wayanad hills"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/45"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-[1140px] w-full px-4 sm:px-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 bg-white/15 backdrop-blur-xs px-5 py-2.5 mb-7 border border-white/15">
              <span className="text-[#D5E5D1] text-sm" aria-hidden="true">
                &#9733;&#9733;&#9733;
              </span>
              <span className="font-serif-display text-sm sm:text-base tracking-wide text-white">
                {RESORT_INFO.category} &bull; Vythiri, Wayanad
              </span>
            </div>

            <h1 className="font-serif-display text-4xl sm:text-6xl lg:text-[68px] font-semibold text-white leading-[1.08] tracking-tight">
              Discover Your Next{" "}
              <span className="block text-[#D5E5D1] mt-1">
                Luxurious Escapes
              </span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-white/85 leading-[1.75] max-w-xl">
              Nestled in the serene hills of Settukunnu, Vythiri, GrandLivet
              Resort brings together private studio villas, mountain-view suite
              rooms, an infinity swimming pool, and warm personalized care by{" "}
              {RESORT_INFO.parentCompany}.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={getWhatsAppUrl(
                  "Hello GrandLivet Resort Wayanad, I would like to book a stay."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="hh-btn"
              >
                <span>Book via WhatsApp</span>
                <span aria-hidden="true">&rarr;</span>
              </a>
              <Link
                href={`/rooms/${ROOM_CATEGORIES[0].slug}`}
                className="hh-btn-outline"
              >
                Explore Rooms
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. OVERLAPPING CAROUSEL + BOOKING ONLINE BAR */}
      <BookingOnlineBar />

      {/* 3. OUR RESORT / ABOUT SECTION (#161616) */}
      <section className="bg-[#161616] py-20 lg:py-24 px-4 sm:px-6">
        <div className="mx-auto max-w-[1140px] grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Image Stack */}
          <div className="lg:col-span-5 relative">
            <div className="relative aspect-[3/4] w-full overflow-hidden border border-white/10">
              <Image
                src="/images/villa/interior.jpeg"
                alt="Warm refined interior inside GrandLivet Resort Wayanad"
                fill
                sizes="(max-width: 1024px) 100vw, 460px"
                className="object-cover"
              />
            </div>
            <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:-right-6 bg-[#52614E] p-6 shadow-2xl border border-white/15 max-w-[230px]">
              <p className="font-serif-display text-4xl font-bold text-white">
                8 Units
              </p>
              <p className="text-xs uppercase tracking-[0.15em] text-[#D5E5D1] mt-1">
                4 Villas &bull; 4 Suites
              </p>
              <p className="text-xs text-white/80 mt-2">
                Rated {RESORT_INFO.rating}/5 by Wayanad travelers
              </p>
            </div>
          </div>

          {/* Right Copy & Feature Cards */}
          <div className="lg:col-span-7">
            <SectionTitle
              eyebrow="Our Resort"
              title="Your Gateway to Comfort,"
              accentTitle="Luxury, and Serene Wayanad"
              description="At GrandLivet Resort Wayanad, every stay is a celebration of highland beauty, authentic hospitality, and elevated 3-star comfort—ideal for couples, families, and weekend retreats."
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
              {[
                {
                  title: "Private Mountain Balconies",
                  text: "Every villa and suite opens onto panoramic views of misty Vythiri hills.",
                },
                {
                  title: "Infinity Swimming Pool",
                  text: "Refresh in our scenic outdoor infinity pool and dedicated kids pool area.",
                },
                {
                  title: "Complimentary Breakfast",
                  text: "Wake up to freshly prepared buffet breakfast at our in-house restaurant.",
                },
                {
                  title: "24/7 Hot Water & Wi-Fi",
                  text: "Thoughtful modern comforts including AC, tea/coffee maker, and parking.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="bg-[#1E1E1E] border border-white/10 p-5 transition-colors hover:border-[#52614E]"
                >
                  <h3 className="font-serif-display text-lg font-semibold text-white mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-white/65 m-0">{item.text}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link href="/about" className="hh-btn">
                More About Us &rarr;
              </Link>
              <a
                href={RESORT_INFO.phonePrimaryHref}
                className="text-sm font-serif-display uppercase tracking-wider text-[#D5E5D1] hover:text-white transition-colors"
              >
                Call {RESORT_INFO.phonePrimary}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FEATURED ROOMS & SUITES SECTION (#151515) */}
      <section className="bg-[#151515] py-20 lg:py-24 px-4 sm:px-6 border-t border-white/5">
        <div className="mx-auto max-w-[1140px]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <SectionTitle
              eyebrow="Rooms & Suites"
              title="Sleep in Comfort Choose From"
              accentTitle="Our Rooms & Suites"
              description="Explore our three curated stay configurations—each crafted with king-size luxury beds, private balconies, and tranquil Wayanad vistas."
            />
            <a
              href={getWhatsAppUrl(
                "Hello GrandLivet Resort Wayanad, please share current room tariffs and availability."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="hh-btn shrink-0"
            >
              Reserve Now
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {ROOM_CATEGORIES.map((room) => (
              <article
                key={room.slug}
                className="hh-room-card group bg-[#292929] border border-white/10 overflow-hidden flex flex-col"
              >
                <Link
                  href={`/rooms/${room.slug}`}
                  className="relative aspect-[4/3] overflow-hidden block"
                >
                  <Image
                    src={room.cardImage}
                    alt={room.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 360px"
                    className="object-cover"
                  />
                  <span className="absolute top-4 left-4 bg-[#161616]/90 text-[#D5E5D1] text-xs uppercase tracking-wider px-3 py-1.5 border border-white/15">
                    {room.badge}
                  </span>
                </Link>

                <div className="hh-room-info p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs uppercase tracking-wider text-[#D5E5D1] mb-2">
                      <span>{room.occupancy}</span>
                      <span className="font-semibold text-white">
                        {room.priceLabel}
                      </span>
                    </div>
                    <h3 className="font-serif-display text-2xl font-semibold text-white mb-3">
                      <Link
                        href={`/rooms/${room.slug}`}
                        className="hover:text-[#D5E5D1] transition-colors"
                      >
                        {room.name}
                      </Link>
                    </h3>
                    <p className="text-sm text-white/75 leading-relaxed mb-5">
                      {room.shortDescription}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/15 flex items-center justify-between gap-3">
                    <Link
                      href={`/rooms/${room.slug}`}
                      className="font-serif-display text-sm uppercase tracking-wider text-white hover:text-[#D5E5D1] inline-flex items-center gap-1.5"
                    >
                      View Details <span>&rarr;</span>
                    </Link>
                    <a
                      href={getWhatsAppUrl(
                        `Hello GrandLivet Resort Wayanad, I would like to book the ${room.name}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs uppercase tracking-wider bg-white/15 hover:bg-white hover:text-[#52614E] text-white px-3.5 py-2 transition-colors"
                    >
                      Book
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE US & COMPLETE RESORT AMENITIES (#161616) */}
      <section className="bg-[#161616] py-20 lg:py-24 px-4 sm:px-6">
        <div className="mx-auto max-w-[1140px] grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <SectionTitle
              eyebrow="Why Choose Us?"
              title="Why We’re the Ideal Destination"
              accentTitle="for Your Getaway"
              description="Every detail at GrandLivet Resort is thoughtfully designed for peaceful rest, mountain views, and effortless family convenience."
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 mt-8">
              {RESORT_AMENITIES.map((amenity) => (
                <div
                  key={amenity}
                  className="flex items-start gap-2.5 text-sm text-white/85"
                >
                  <span
                    className="text-[#D5E5D1] mt-0.5 shrink-0"
                    aria-hidden="true"
                  >
                    &#10003;
                  </span>
                  <span>{amenity}</span>
                </div>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link href="/nearby-places" className="hh-btn">
                Explore Nearby Places &rarr;
              </Link>
              <Link href="/contact" className="hh-btn-outline">
                Plan Your Visit
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="relative aspect-[3/4] overflow-hidden border border-white/10">
              <Image
                src="/images/suite/view.jpeg"
                alt="Panoramic Wayanad hills view from suite balcony"
                fill
                sizes="(max-width: 1024px) 50vw, 270px"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col gap-4">
              <div className="relative aspect-[4/3] overflow-hidden border border-white/10">
                <Image
                  src="/images/common/interior2.jpeg"
                  alt="Spacious luxury lounge at GrandLivet Resort"
                  fill
                  sizes="(max-width: 1024px) 50vw, 270px"
                  className="object-cover"
                />
              </div>
              <div className="bg-[#52614E] p-6 flex-1 flex flex-col justify-center">
                <p className="font-serif-display text-3xl sm:text-4xl font-bold text-white">
                  100%
                </p>
                <p className="text-sm text-[#D5E5D1] mt-1 font-medium">
                  Mountain View Balconies Across All Rooms
                </p>
                <p className="text-xs text-white/80 mt-2">
                  Minutes from Karlad Lake &amp; Banasura Sagar Dam
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. ENHANCING YOUR STAY WITH EXCLUSIVE SERVICES (#1E1E1E) */}
      <section className="bg-[#1E1E1E] py-20 lg:py-24 px-4 sm:px-6 border-t border-white/5">
        <div className="mx-auto max-w-[1140px]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <SectionTitle
              eyebrow="Services & Facilities"
              title="Enhancing Your Stay With"
              accentTitle="Exclusive Services"
            />
            <div className="bg-[#232323] border border-white/10 px-6 py-4">
              <p className="text-xs uppercase tracking-widest text-[#D5E5D1]">
                For Reservations &amp; Info
              </p>
              <a
                href={RESORT_INFO.phonePrimaryHref}
                className="font-serif-display text-xl font-semibold text-white hover:text-[#D5E5D1] transition-colors"
              >
                {RESORT_INFO.phonePrimary}
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CORE_SERVICES.map((service) => (
              <div
                key={service.title}
                className="bg-[#161616] border border-white/10 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#52614E]"
              >
                <span className="inline-block w-10 h-0.5 bg-[#52614E] mb-4" />
                <h3 className="font-serif-display text-xl font-semibold text-white mb-3">
                  {service.title}
                </h3>
                <p className="text-sm text-white/65 leading-relaxed m-0">
                  {service.description}
                </p>
              </div>
            ))}
          </div>

          {/* Highlight Nearby Destinations Teaser */}
          <div className="mt-14 bg-[#161616] border border-white/10 p-7 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div>
              <p className="font-serif-display text-xs uppercase tracking-[0.2em] text-[#D5E5D1] mb-2">
                Explore Wayanad
              </p>
              <h3 className="font-serif-display text-2xl sm:text-3xl font-semibold text-white">
                Close to {NEARBY_PLACES[0].name.split("(")[0].trim()} &amp;{" "}
                {NEARBY_PLACES[1].name}
              </h3>
              <p className="text-sm text-white/70 mt-2 max-w-2xl">
                Discover Karlad Lake (~4 km), Banasura Sagar Dam (~7 km),
                Banasuramala Meenmutty Waterfalls (~10 km), and Pookode Lake
                right from our Vythiri base.
              </p>
            </div>
            <Link href="/nearby-places" className="hh-btn shrink-0">
              View Nearby Places &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* 7. MARQUEE ANIMATION BAR (#52614E) */}
      <div
        className="bg-[#52614E] py-5 overflow-hidden border-y border-white/15"
        aria-label="Resort Highlights"
      >
        <div className="hh-marquee-track">
          {[...marqueeItems, ...marqueeItems].map((item, idx) => (
            <div key={idx} className="flex items-center shrink-0">
              <span className="font-serif-display text-xl sm:text-2xl font-semibold text-white px-6">
                {item}
              </span>
              <span className="text-[#D5E5D1] text-lg" aria-hidden="true">
                &#10022;
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* 8. GET IN TOUCH / QUICK BOOKING INQUIRY (#1D1D1D) */}
      <section className="bg-[#1D1D1D] py-20 lg:py-24 px-4 sm:px-6">
        <div className="mx-auto max-w-[1140px] grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 bg-[#161616] border border-white/10 p-7 sm:p-10">
            <SectionTitle
              eyebrow="Get In Touch"
              title="Contact With Us"
              description="Send your preferred dates or room questions directly to our Vythiri reservations desk via WhatsApp or email."
            />
            <div className="mt-7">
              <ContactForm variant="dark" />
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <SectionTitle
              eyebrow="Direct Desk"
              title="Contact With Our Team"
              description="Speak directly with our hospitality team for instant availability, group bookings, or directions."
            />

            <div className="bg-[#161616] border border-white/10 p-6 space-y-5">
              <div>
                <p className="text-xs uppercase tracking-widest text-[#D5E5D1] mb-1">
                  Call Us Anytime
                </p>
                <div className="flex flex-col gap-1">
                  <a
                    href={RESORT_INFO.phonePrimaryHref}
                    className="font-serif-display text-xl text-white hover:text-[#D5E5D1] transition-colors"
                  >
                    {RESORT_INFO.phonePrimary}
                  </a>
                  <a
                    href={RESORT_INFO.phoneSecondaryHref}
                    className="font-serif-display text-lg text-white/85 hover:text-[#D5E5D1] transition-colors"
                  >
                    {RESORT_INFO.phoneSecondary}
                  </a>
                </div>
              </div>

              <div className="border-t border-white/10 pt-4">
                <p className="text-xs uppercase tracking-widest text-[#D5E5D1] mb-1">
                  Send Us E-Mail
                </p>
                <a
                  href={RESORT_INFO.emailHref}
                  className="text-base text-white hover:text-[#D5E5D1] transition-colors break-all"
                >
                  {RESORT_INFO.email}
                </a>
              </div>

              <div className="border-t border-white/10 pt-4">
                <p className="text-xs uppercase tracking-widest text-[#D5E5D1] mb-1">
                  Resort Location
                </p>
                <p className="text-sm text-white/75 m-0 mb-2">
                  {RESORT_INFO.fullAddress}
                </p>
                <a
                  href={RESORT_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs uppercase tracking-wider text-[#D5E5D1] hover:underline"
                >
                  Open in Google Maps &rarr;
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
