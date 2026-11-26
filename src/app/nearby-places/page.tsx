import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { NEARBY_PLACES, RESORT_INFO, getWhatsAppUrl } from "@/data/resort";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { SectionTitle } from "@/components/SectionTitle";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Nearby Places in Wayanad",
  description:
    "Explore top Wayanad attractions near GrandLivet Resort — Banasura Sagar Dam & Boating (~7 km), Banasuramala Meenmutty Waterfalls (~10 km), Karlad Lake (~4 km), Pookode Lake, and Lakkidi View Point.",
  alternates: {
    canonical: "/nearby-places",
  },
};

export default function NearbyPlacesPage() {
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
        name: "Nearby Places",
        item: `${RESORT_INFO.baseUrl}/nearby-places`,
      },
    ],
  };

  return (
    <>
      <JsonLd data={breadcrumbSchema} />

      <PageBreadcrumb
        title="Nearby Places"
        subtitle="Explore Wayanad’s celebrated dams, waterfalls, and mountain viewpoints just a short scenic drive from GrandLivet Resort."
        bannerImage="/images/nearby/banasura-sagar-dam.jpg"
        bannerAlt="Banasura Sagar Dam and Wayanad hills near GrandLivet Resort"
      />

      {/* Attractions Grid (#161616) */}
      <section className="bg-[#161616] py-20 lg:py-24 px-4 sm:px-6">
        <div className="mx-auto max-w-[1140px]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <SectionTitle
              eyebrow="Explore Wayanad"
              title="Top Nearby"
              accentTitle="Attractions & Spots"
              description="Plan your sightseeing effortlessly from our Settukunnu, Vythiri location. Approximate road distances are listed for your convenience."
            />
            <a
              href={getWhatsAppUrl(
                "Hello GrandLivet Resort Wayanad, please help me plan sightseeing around Banasura Sagar Dam and nearby Wayanad spots."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="hh-btn shrink-0"
            >
              Ask Concierge for Routes
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {NEARBY_PLACES.map((place) => (
              <article
                key={place.id}
                className="bg-[#232323] border border-white/10 overflow-hidden flex flex-col transition-transform duration-300 hover:-translate-y-1 hover:border-[#52614E]"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={place.image}
                    alt={place.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 360px"
                    className="object-cover"
                  />
                  <span className="absolute top-4 left-4 bg-[#161616]/90 text-[#D5E5D1] text-xs uppercase tracking-wider px-3 py-1 border border-white/15">
                    {place.category}
                  </span>
                  <span className="absolute bottom-4 right-4 bg-[#52614E] text-white text-xs font-semibold uppercase tracking-wider px-3 py-1">
                    {place.distance}
                  </span>
                </div>

                <div className="p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#D5E5D1] mb-2">
                      {place.driveTimeNote}
                    </p>
                    <h2 className="font-serif-display text-2xl font-semibold text-white mb-3">
                      {place.name}
                    </h2>
                    <p className="text-sm text-white/70 leading-relaxed mb-6">
                      {place.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                    <a
                      href={place.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hh-btn w-full text-center"
                    >
                      View Location on Maps &rarr;
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Resort Map Base & Sightseeing Tips (#1E1E1E) */}
      <section className="bg-[#1E1E1E] py-20 px-4 sm:px-6 border-t border-white/5">
        <div className="mx-auto max-w-[1140px] grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <SectionTitle
              eyebrow="Base Location"
              title="Start Your Wayanad"
              accentTitle="Journey From Here"
              description="Located at 6 Mail, Settukunnu, Dam Road, Valiyapara, Vengapally, Vythiri—GrandLivet Resort places you right along the scenic route to Banasura Reservoir and Karlad Lake."
            />

            <div className="mt-6 bg-[#161616] border border-white/10 p-6 space-y-3">
              <p className="text-xs uppercase tracking-widest text-[#D5E5D1]">
                Quick Travel Tips
              </p>
              <ul className="text-sm text-white/75 space-y-2 pl-4 list-disc">
                <li>
                  Best visiting hours: early mornings and late afternoons for
                  misty mountain views and sunset viewpoints.
                </li>
                <li>
                  Nearest Airport: Calicut International Airport (CCJ), approx.
                  54 km straight-line (~2.5–3 hrs ghat drive).
                </li>
                <li>
                  Ask our front desk for recommended local routes and cab
                  arrangements.
                </li>
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/contact" className="hh-btn">
                Plan With Our Team
              </Link>
              <a
                href={RESORT_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hh-btn-outline"
              >
                Resort Directions
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#161616] border border-white/10 overflow-hidden">
            <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between">
              <h3 className="font-serif-display text-xl text-white">
                Map Preview — Vythiri, Wayanad
              </h3>
              <span className="text-xs text-[#D5E5D1] uppercase tracking-wider">
                Kerala 673575
              </span>
            </div>
            <iframe
              title="GrandLivet Resort Wayanad Location Map"
              src={RESORT_INFO.googleMapsEmbedUrl}
              width="100%"
              height="380"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}
