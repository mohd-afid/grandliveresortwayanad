import Link from "next/link";
import Image from "next/image";
import {
  RESORT_GALLERY,
  RESORT_INFO,
  ROOM_CATEGORIES,
  getWhatsAppUrl,
} from "@/data/resort";

export function Footer() {
  const galleryThumbs = RESORT_GALLERY.slice(0, 6);

  return (
    <footer className="bg-[#161616] text-white border-t border-white/10">
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6 pt-20 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Brand & Social */}
          <div>
            <Link href="/" className="inline-block mb-5">
              <Image
                src="/images/logo.png"
                alt={RESORT_INFO.fullName}
                width={175}
                height={44}
                className="h-11 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-white/70 leading-relaxed mb-5">
              A tranquil 3-star mountain retreat in Vythiri, Wayanad—featuring
              private studio villas, spacious suites, infinity swimming pool,
              and warm hospitality by {RESORT_INFO.parentCompany}.
            </p>
            <h4 className="font-serif-display text-base font-semibold text-white mb-3">
              Follow &amp; Connect :
            </h4>
            <div className="flex items-center gap-2.5">
              <a
                href={RESORT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram @grandlivetresortwayanad"
                className="w-10 h-10 rounded-full border border-[#7B7B7B] flex items-center justify-center text-white transition-colors hover:bg-[#52614E] hover:border-[#52614E]"
              >
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                className="w-10 h-10 rounded-full border border-[#7B7B7B] flex items-center justify-center text-white transition-colors hover:bg-[#52614E] hover:border-[#52614E]"
              >
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.1-.472-.149-.672.15-.198.297-.767.967-.94 1.165-.173.198-.347.223-.644.075-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.447-.521.149-.174.198-.298.298-.497.1-.198.05-.372-.025-.521-.075-.149-.672-1.611-.92-2.206-.242-.579-.487-.5-.672-.51-.173-.008-.373-.01-.572-.01-.198 0-.52.074-.792.372-.273.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.883 1.213 3.083.149.198 2.1 3.2 5.077 4.487.709.306 1.262.489 1.694.626.712.227 1.36.195 1.872.118.572-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414-.074-.124-.272-.198-.57-.347z" />
                  <path d="M12.004 2.003C6.477 2.003 2 6.48 2 12.01c0 2.118.616 4.083 1.681 5.723L2 22l4.468-1.648A9.95 9.95 0 0012.004 22c5.527 0 10.004-4.477 10.004-9.99 0-5.53-4.477-9.99-10.004-9.99zm0 18.18c-1.879 0-3.65-.552-5.144-1.503l-.368-.215-2.652.98.891-2.598-.24-.422A7.977 7.977 0 014.004 12.01c0-4.418 3.584-8.01 8-8.01 4.416 0 8 3.592 8 8.01 0 4.418-3.584 8.01-8 8.01z" />
                </svg>
              </a>
              <a
                href={RESORT_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View on Google Maps"
                className="w-10 h-10 rounded-full border border-[#7B7B7B] flex items-center justify-center text-white transition-colors hover:bg-[#52614E] hover:border-[#52614E]"
              >
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 21s-6-5.686-6-11a6 6 0 1112 0c0 5.314-6 11-6 11z"
                  />
                  <circle cx="12" cy="10" r="2.2" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Explore & Rooms */}
          <div>
            <h3 className="font-serif-display text-2xl font-semibold text-white mb-5">
              Useful Links
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75 list-none p-0">
              <li>
                <Link href="/" className="hover:text-[#D5E5D1] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-[#D5E5D1] transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/nearby-places"
                  className="hover:text-[#D5E5D1] transition-colors"
                >
                  Nearby Places
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-[#D5E5D1] transition-colors"
                >
                  Contact Us
                </Link>
              </li>
              {ROOM_CATEGORIES.map((room) => (
                <li key={room.slug}>
                  <Link
                    href={`/rooms/${room.slug}`}
                    className="hover:text-[#D5E5D1] transition-colors"
                  >
                    {room.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div>
            <h3 className="font-serif-display text-2xl font-semibold text-white mb-5">
              Contact Info
            </h3>
            <ul className="space-y-3 text-sm text-white/75 list-none p-0">
              <li>
                <span className="block text-xs uppercase tracking-wider text-[#D5E5D1] mb-0.5">
                  Address
                </span>
                {RESORT_INFO.fullAddress}
              </li>
              <li>
                <span className="block text-xs uppercase tracking-wider text-[#D5E5D1] mb-0.5">
                  Phone / WhatsApp
                </span>
                <div className="flex flex-col gap-1">
                  <a
                    href={RESORT_INFO.phonePrimaryHref}
                    className="hover:text-[#D5E5D1] transition-colors"
                  >
                    {RESORT_INFO.phonePrimary}
                  </a>
                  <a
                    href={RESORT_INFO.phoneSecondaryHref}
                    className="hover:text-[#D5E5D1] transition-colors"
                  >
                    {RESORT_INFO.phoneSecondary}
                  </a>
                </div>
              </li>
              <li>
                <span className="block text-xs uppercase tracking-wider text-[#D5E5D1] mb-0.5">
                  Email
                </span>
                <a
                  href={RESORT_INFO.emailHref}
                  className="hover:text-[#D5E5D1] transition-colors break-all"
                >
                  {RESORT_INFO.email}
                </a>
              </li>
              <li>
                <span className="block text-xs uppercase tracking-wider text-[#D5E5D1] mb-0.5">
                  Check-In / Check-Out
                </span>
                <span>
                  {RESORT_INFO.checkInTime} / {RESORT_INFO.checkOutTime}
                </span>
              </li>
            </ul>
          </div>

          {/* Column 4: Our Gallery */}
          <div>
            <h3 className="font-serif-display text-2xl font-semibold text-white mb-5">
              Our Gallery
            </h3>
            <div className="grid grid-cols-3 gap-2">
              {galleryThumbs.map((img) => (
                <Link
                  key={img.src}
                  href="/about#resort-gallery"
                  className="relative aspect-square overflow-hidden bg-[#232323] group"
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="90px"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="bg-[#1E1E1E] border-t border-white/10 py-4">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/70">
          <p className="m-0">
            &copy; 2026 {RESORT_INFO.fullName}. All rights reserved.
          </p>
          <p className="m-0">
            Parent Company:{" "}
            <span className="text-[#D5E5D1] font-medium">
              {RESORT_INFO.parentCompany}
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
