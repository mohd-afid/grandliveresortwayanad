import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  CORE_SERVICES,
  RESORT_AMENITIES,
  RESORT_GALLERY,
  RESORT_INFO,
  ROOM_CATEGORIES,
  getWhatsAppUrl,
} from "@/data/resort";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { SectionTitle } from "@/components/SectionTitle";
import { GalleryLightbox } from "@/components/GalleryLightbox";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Discover the story of GrandLivet Resort Wayanad by Dreams Holidays Group — a serene 3-star mountain retreat in Vythiri with 8 boutique rooms, infinity pool, and mountain view balconies.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: RESORT_INFO.baseUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "About Us",
        item: `${RESORT_INFO.baseUrl}/about`,
      },
    ],
  };

  return (
    <>
      <JsonLd data={breadcrumbSchema} />

      <PageBreadcrumb
        title="About Us"
        subtitle="Luxury stays in Wayanad—crafted with warm hospitality, curated mountain experiences, and serene 3-star comfort."
        bannerImage="/images/suite/interior.jpeg"
        bannerAlt="About GrandLivet Resort Wayanad interior"
      />

      {/* Section 1: Our Story (#161616 - mirrors HotelHub post-1655 section 1) */}
      <section className="bg-[#161616] py-20 lg:py-24 px-4 sm:px-6">
        <div className="mx-auto max-w-[1140px] grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 relative">
            <div className="relative aspect-[3/4] overflow-hidden border border-white/10">
              <Image
                src="/images/villa/suit.jpeg"
                alt="GrandLivet Resort Wayanad property exterior"
                fill
                sizes="(max-width: 1024px) 100vw, 460px"
                className="object-cover"
              />
            </div>
            <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:-right-5 bg-[#52614E] p-6 border border-white/15">
              <p className="font-serif-display text-3xl font-bold text-white">
                {RESORT_INFO.rating} &#9733;
              </p>
              <p className="text-xs uppercase tracking-widest text-[#D5E5D1] mt-1">
                Guest Rated Retreat
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <SectionTitle
              eyebrow="Our Story"
              title="Our Story of Refined"
              accentTitle="Wayanad Retreats"
              description={`At ${RESORT_INFO.parentCompany}, every stay at ${RESORT_INFO.fullName} is a celebration of local highland beauty, authentic Kerala hospitality, and unhurried comfort.`}
            />

            <p className="mt-5 text-white/75 text-base leading-relaxed">
              Tucked along Settukunnu Road in Vythiri, Wayanad, our boutique
              property offers just eight exclusive accommodations—four Private
              Single Studio Villas and four spacious Premium Suite Rooms—ensuring
              privacy, attentive service, and peaceful views of the surrounding
              Western Ghats.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-7">
              {[
                {
                  title: "Exclusive Escapes",
                  desc: "Intimate 8-room layout crafted for couples, families, and quiet nature stays.",
                },
                {
                  title: "Local Inspiration",
                  desc: "Close to Karlad Lake, Banasura Sagar Dam, and seasonal monsoon waterfalls.",
                },
                {
                  title: "Personal Concierge",
                  desc: "Thoughtful support from check-in planning to local sightseeing routes.",
                },
                {
                  title: "Mountain View Balconies",
                  desc: "Wake up to mist-covered hills and fresh mountain air in every room.",
                },
              ].map((card) => (
                <div
                  key={card.title}
                  className="bg-[#1E1E1E] border border-white/10 p-5"
                >
                  <h3 className="font-serif-display text-lg font-semibold text-white mb-1.5">
                    {card.title}
                  </h3>
                  <p className="text-sm text-white/65 m-0">{card.desc}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href={`/rooms/${ROOM_CATEGORIES[0].slug}`}
                className="hh-btn"
              >
                Explore Rooms &rarr;
              </Link>
              <Link href="/contact" className="hh-btn-outline">
                Contact Concierge
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Signature HotelHub Light Sage Contrast Section (#F3F8F1) */}
      <section className="bg-[#F3F8F1] text-[#161616] py-20 lg:py-24 px-4 sm:px-6">
        <div className="mx-auto max-w-[1140px] grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <SectionTitle
              eyebrow="About Our Resort"
              title="Crafted for Rest, Nature &"
              accentTitle="Memorable Getaways"
              description="We believe travel should feel effortless and naturally inspired. Every room, breakfast table, and balcony view at GrandLivet Resort reflects calm luxury and genuine care."
              theme="light"
            />

            <div className="grid grid-cols-2 gap-6 mt-8 pt-6 border-t border-[#52614E]/20">
              <div>
                <p className="font-serif-display text-4xl sm:text-5xl font-bold text-[#52614E]">
                  8
                </p>
                <p className="text-sm font-semibold text-[#161616] mt-1">
                  Boutique Villas &amp; Suites
                </p>
              </div>
              <div>
                <p className="font-serif-display text-4xl sm:text-5xl font-bold text-[#52614E]">
                  100%
                </p>
                <p className="text-sm font-semibold text-[#161616] mt-1">
                  Mountain View Balconies
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={getWhatsAppUrl(
                  "Hello GrandLivet Resort Wayanad, I would like to learn more and book a room."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="hh-btn"
              >
                Book on WhatsApp &rarr;
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="relative aspect-[3/4] overflow-hidden shadow-lg">
              <Image
                src="/images/villa/view.jpeg"
                alt="Scenic Wayanad view from GrandLivet Resort balcony"
                fill
                sizes="(max-width: 1024px) 50vw, 270px"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[3/4] overflow-hidden shadow-lg mt-8">
              <Image
                src="/images/suite/interior1.jpeg"
                alt="Spacious suite lounge at GrandLivet Resort"
                fill
                sizes="(max-width: 1024px) 50vw, 270px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Property Features & Services (#1E1E1E) */}
      <section className="bg-[#1E1E1E] py-20 px-4 sm:px-6">
        <div className="mx-auto max-w-[1140px]">
          <SectionTitle
            eyebrow="Resort Facilities"
            title="Unique Features &"
            accentTitle="Guest Experiences"
            align="center"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {CORE_SERVICES.map((svc) => (
              <div
                key={svc.title}
                className="bg-[#161616] border border-white/10 p-6"
              >
                <h3 className="font-serif-display text-xl font-semibold text-white mb-2">
                  {svc.title}
                </h3>
                <p className="text-sm text-white/65 m-0">{svc.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 bg-[#161616] border border-white/10 p-7 sm:p-9">
            <h3 className="font-serif-display text-2xl font-semibold text-white mb-5">
              Complete Property Amenities
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {RESORT_AMENITIES.map((amenity) => (
                <div
                  key={amenity}
                  className="flex items-center gap-2.5 text-sm text-white/80"
                >
                  <span className="text-[#D5E5D1]" aria-hidden="true">
                    &#10003;
                  </span>
                  <span>{amenity}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Our Gallery (#161616 - mirrors HotelHub About Gallery) */}
      <section id="resort-gallery" className="bg-[#161616] py-20 px-4 sm:px-6">
        <div className="mx-auto max-w-[1140px]">
          <div className="mb-12">
            <SectionTitle
              eyebrow="Gallery"
              title="Our Resort"
              accentTitle="Gallery"
              description="Click any photograph to view our villas, suites, interiors, and Wayanad mountain vistas in full detail."
              align="center"
            />
          </div>

          <GalleryLightbox items={RESORT_GALLERY} columns={4} />
        </div>
      </section>
    </>
  );
}
