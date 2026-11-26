import Image from "next/image";
import Link from "next/link";
import {
  RESORT_INFO,
  ROOM_CATEGORIES,
  RoomCategory,
  getWhatsAppUrl,
} from "@/data/resort";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { GalleryLightbox } from "@/components/GalleryLightbox";
import { RoomReservationForm } from "@/components/RoomReservationForm";
import { JsonLd } from "@/components/JsonLd";

export function RoomDetailView({ room }: { room: RoomCategory }) {
  const otherRooms = ROOM_CATEGORIES.filter((r) => r.slug !== room.slug);

  const roomSchema = {
    "@context": "https://schema.org",
    "@type": "HotelRoom",
    name: room.name,
    description: room.tagline,
    url: `${RESORT_INFO.baseUrl}/rooms/${room.slug}`,
    bed: room.bedType,
    occupancy: {
      "@type": "QuantitativeValue",
      name: room.occupancy,
    },
    image: room.gallery.map((g) => `${RESORT_INFO.baseUrl}${g.src}`),
    amenityFeature: room.amenities.map((a) => ({
      "@type": "LocationFeatureSpecification",
      name: a,
      value: true,
    })),
    containedInPlace: {
      "@type": "Hotel",
      name: RESORT_INFO.fullName,
      url: RESORT_INFO.baseUrl,
    },
  };

  return (
    <>
      <JsonLd data={roomSchema} />

      <PageBreadcrumb
        title={room.name}
        subtitle={room.tagline}
        bannerImage={room.heroImage}
        bannerAlt={`${room.name} at GrandLivet Resort Wayanad`}
      />

      {/* HotelHub Single Accommodation Two-Column Layout */}
      <section className="bg-[#161616] py-16 lg:py-24 px-4 sm:px-6">
        <div className="mx-auto max-w-[1140px] grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left 8 Columns: Main Showcase, Description, Details, Gallery, Amenities, Reservation Form */}
          <div className="lg:col-span-8 space-y-12">
            {/* Primary Photo */}
            <div className="relative aspect-[16/10] w-full overflow-hidden border border-white/10 bg-[#232323]">
              <Image
                src={room.cardImage}
                alt={room.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 750px"
                className="object-cover"
              />
              <span className="absolute top-4 left-4 bg-[#52614E] text-white text-xs uppercase tracking-widest px-3.5 py-1.5">
                {room.badge}
              </span>
            </div>

            {/* Room Description */}
            <div className="space-y-4">
              <p className="font-serif-display text-sm uppercase tracking-[0.18em] text-[#D5E5D1]">
                Accommodation Overview
              </p>
              <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold text-white">
                {room.name}
              </h2>
              {room.fullDescription.map((para, i) => (
                <p
                  key={i}
                  className="text-base text-white/75 leading-[1.8] m-0"
                >
                  {para}
                </p>
              ))}
            </div>

            {/* Details Grid (mirrors mphb-single-room-type-attributes) */}
            <div className="bg-[#1E1E1E] border border-white/10 p-7 sm:p-8">
              <h3 className="font-serif-display text-2xl font-semibold text-white mb-6">
                Details &amp; Occupancy
              </h3>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="border-b border-white/10 pb-3">
                  <dt className="text-xs uppercase tracking-wider text-[#D5E5D1]">
                    Pricing
                  </dt>
                  <dd className="text-lg font-semibold text-white mt-1">
                    {room.priceLabel}{" "}
                    <span className="text-xs font-normal text-white/60">
                      (Contact for seasonal offers)
                    </span>
                  </dd>
                </div>
                <div className="border-b border-white/10 pb-3">
                  <dt className="text-xs uppercase tracking-wider text-[#D5E5D1]">
                    Occupancy
                  </dt>
                  <dd className="text-lg font-semibold text-white mt-1">
                    {room.occupancy}
                  </dd>
                </div>
                <div className="border-b border-white/10 pb-3">
                  <dt className="text-xs uppercase tracking-wider text-[#D5E5D1]">
                    Bed Type
                  </dt>
                  <dd className="text-base text-white/90 mt-1">
                    {room.bedType}
                  </dd>
                </div>
                <div className="border-b border-white/10 pb-3">
                  <dt className="text-xs uppercase tracking-wider text-[#D5E5D1]">
                    Inventory
                  </dt>
                  <dd className="text-base text-white/90 mt-1">
                    {room.unitsAvailable}
                  </dd>
                </div>
                <div className="sm:col-span-2 pt-1 flex flex-wrap gap-3">
                  {room.highlights.map((h) => (
                    <span
                      key={h}
                      className="text-xs bg-[#292929] border border-white/10 text-[#D5E5D1] px-3 py-1.5"
                    >
                      {h}
                    </span>
                  ))}
                </div>
              </dl>
            </div>

            {/* Room Photographs Gallery */}
            <div>
              <h3 className="font-serif-display text-2xl sm:text-3xl font-semibold text-white mb-6">
                Room Photographs
              </h3>
              <GalleryLightbox items={room.gallery} columns={2} />
            </div>

            {/* Room Amenities */}
            <div className="bg-[#1E1E1E] border border-white/10 p-7 sm:p-8">
              <h3 className="font-serif-display text-2xl font-semibold text-white mb-5">
                Room Amenities &amp; Inclusions
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 list-none p-0 m-0">
                {room.amenities.map((amenity) => (
                  <li
                    key={amenity}
                    className="flex items-start gap-2.5 text-sm text-white/85"
                  >
                    <span className="text-[#D5E5D1] mt-0.5" aria-hidden="true">
                      &#10003;
                    </span>
                    <span>{amenity}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Reservation Form (mirrors HotelHub Room Detail Reservation Form) */}
            <div
              id="reserve-room"
              className="bg-[#232323] border border-white/15 p-7 sm:p-9"
            >
              <h3 className="font-serif-display text-2xl sm:text-3xl font-semibold text-white mb-2">
                Reservation Request
              </h3>
              <p className="text-sm text-white/70 mb-6">
                Send your preferred dates for the {room.name} directly to our
                reservations desk via WhatsApp or Email.
              </p>
              <RoomReservationForm roomName={room.name} />
            </div>
          </div>

          {/* Right 4 Columns: Sticky Booking Sidebar */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
            {/* Tariff & Instant Booking Card */}
            <div className="bg-[#232323] border border-white/15 p-7">
              <p className="text-xs uppercase tracking-[0.2em] text-[#D5E5D1] mb-1">
                Prices Start At
              </p>
              <p className="font-serif-display text-3xl font-bold text-white mb-1">
                {room.priceLabel}
              </p>
              <p className="text-xs text-white/65 mb-6">
                Includes complimentary buffet breakfast &amp; infinity pool access.
              </p>

              <div className="space-y-3">
                <a
                  href={getWhatsAppUrl(
                    `Hello GrandLivet Resort Wayanad, I would like to book the ${room.name}. Please share availability and tariff.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hh-btn w-full text-center"
                >
                  Book via WhatsApp
                </a>
                <a
                  href={RESORT_INFO.phonePrimaryHref}
                  className="hh-btn-outline w-full text-center"
                >
                  Call {RESORT_INFO.phonePrimary}
                </a>
              </div>

              <div className="mt-6 pt-5 border-t border-white/10 space-y-2 text-xs text-white/75">
                <p className="flex justify-between">
                  <span>Check-In:</span>
                  <strong className="text-white">{RESORT_INFO.checkInTime}</strong>
                </p>
                <p className="flex justify-between">
                  <span>Check-Out:</span>
                  <strong className="text-white">{RESORT_INFO.checkOutTime}</strong>
                </p>
                <p className="flex justify-between">
                  <span>Occupancy:</span>
                  <strong className="text-white">{room.occupancy}</strong>
                </p>
                <p className="flex justify-between">
                  <span>Email:</span>
                  <a
                    href={RESORT_INFO.emailHref}
                    className="text-[#D5E5D1] hover:underline"
                  >
                    {RESORT_INFO.email}
                  </a>
                </p>
              </div>
            </div>

            {/* Other Room Categories */}
            <div className="bg-[#1E1E1E] border border-white/10 p-7">
              <h3 className="font-serif-display text-xl font-semibold text-white mb-4">
                Other Accommodations
              </h3>
              <div className="space-y-4">
                {otherRooms.map((other) => (
                  <Link
                    key={other.slug}
                    href={`/rooms/${other.slug}`}
                    className="flex items-center gap-3.5 group"
                  >
                    <div className="relative w-20 h-16 shrink-0 overflow-hidden bg-[#292929]">
                      <Image
                        src={other.cardImage}
                        alt={other.name}
                        fill
                        sizes="80px"
                        className="object-cover group-hover:scale-105 transition-transform"
                      />
                    </div>
                    <div>
                      <h4 className="font-serif-display text-base font-medium text-white group-hover:text-[#D5E5D1] transition-colors">
                        {other.name}
                      </h4>
                      <p className="text-xs text-[#D5E5D1] mt-0.5">
                        {other.priceLabel}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Quick Location Card */}
            <div className="bg-[#52614E] p-7">
              <h3 className="font-serif-display text-xl font-semibold text-white mb-2">
                Need Directions or Custom Dates?
              </h3>
              <p className="text-sm text-white/85 mb-4">
                Located in Settukunnu, Vythiri—minutes from Banasura Sagar Dam
                and Karlad Lake.
              </p>
              <Link href="/contact" className="hh-btn-outline w-full text-center">
                Contact &amp; Map &rarr;
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
