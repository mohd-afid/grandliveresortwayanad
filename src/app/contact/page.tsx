import type { Metadata } from "next";
import { RESORT_INFO, getWhatsAppUrl } from "@/data/resort";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { SectionTitle } from "@/components/SectionTitle";
import { ContactForm } from "@/components/ContactForm";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact GrandLivet Resort Wayanad for bookings, room tariffs, and directions. Call +91 82819 68888, WhatsApp, or visit us at Settukunnu Road, Vythiri, Wayanad.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    name: RESORT_INFO.fullName,
    url: `${RESORT_INFO.baseUrl}/contact`,
    telephone: [RESORT_INFO.phonePrimary, RESORT_INFO.phoneSecondary],
    email: RESORT_INFO.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "6 Mail, Settukunnu, Dam Road, Valiyapara, Vengapally",
      addressLocality: "Vythiri, Wayanad",
      addressRegion: "Kerala",
      postalCode: "673575",
      addressCountry: "IN",
    },
    hasMap: RESORT_INFO.googleMapsUrl,
  };

  return (
    <>
      <JsonLd data={contactSchema} />

      <PageBreadcrumb
        title="Contact Us"
        subtitle="Tell us your dates and preferences—our Vythiri hospitality desk is ready to assist 24/7."
        bannerImage="/images/common/view.jpeg"
        bannerAlt="Wayanad mountain view at GrandLivet Resort"
      />

      {/* HotelHub Signature Sage Olive Contact Section (#52614E / #404B3D from post-1957.css) */}
      <section className="bg-[#52614E] py-16 lg:py-24 px-4 sm:px-6">
        <div className="mx-auto max-w-[1140px] space-y-12">
          {/* Top 3 Contact Info Cards over dark architectural overlay */}
          <div className="relative bg-[#161616]/90 border border-white/15 p-6 sm:p-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Address */}
              <div className="bg-[#404B3D] p-7 border border-white/15">
                <p className="text-xs uppercase tracking-[0.2em] text-[#D5E5D1] mb-2">
                  Resort Address
                </p>
                <h2 className="font-serif-display text-2xl font-semibold text-white mb-3">
                  Visit Our Resort
                </h2>
                <p className="text-sm text-white/85 leading-relaxed mb-4">
                  {RESORT_INFO.fullAddress}
                </p>
                <a
                  href={RESORT_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs uppercase tracking-wider text-[#D5E5D1] hover:underline font-semibold"
                >
                  Open in Google Maps &rarr;
                </a>
              </div>

              {/* Call & WhatsApp */}
              <div className="bg-[#404B3D] p-7 border border-white/15">
                <p className="text-xs uppercase tracking-[0.2em] text-[#D5E5D1] mb-2">
                  Make A Call / WhatsApp
                </p>
                <h2 className="font-serif-display text-2xl font-semibold text-white mb-3">
                  24/7 Reservations
                </h2>
                <div className="space-y-2 text-sm">
                  <a
                    href={RESORT_INFO.phonePrimaryHref}
                    className="block text-base font-semibold text-white hover:text-[#D5E5D1]"
                  >
                    {RESORT_INFO.phonePrimary}
                  </a>
                  <a
                    href={RESORT_INFO.phoneSecondaryHref}
                    className="block text-base text-white/90 hover:text-[#D5E5D1]"
                  >
                    {RESORT_INFO.phoneSecondary}
                  </a>
                </div>
                <a
                  href={getWhatsAppUrl(
                    "Hello GrandLivet Resort Wayanad, I have an inquiry about booking a stay."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-4 bg-[#25D366] hover:bg-[#1fb457] text-white text-xs uppercase tracking-wider font-semibold px-4 py-2 transition-colors"
                >
                  Chat on WhatsApp
                </a>
              </div>

              {/* Email & Social */}
              <div className="bg-[#404B3D] p-7 border border-white/15">
                <p className="text-xs uppercase tracking-[0.2em] text-[#D5E5D1] mb-2">
                  24/7 Support
                </p>
                <h2 className="font-serif-display text-2xl font-semibold text-white mb-3">
                  Email &amp; Hours
                </h2>
                <a
                  href={RESORT_INFO.emailHref}
                  className="block text-sm sm:text-base text-white hover:text-[#D5E5D1] break-all mb-3"
                >
                  {RESORT_INFO.email}
                </a>
                <p className="text-xs text-white/80 mb-2">
                  Check-In: {RESORT_INFO.checkInTime} &bull; Check-Out:{" "}
                  {RESORT_INFO.checkOutTime}
                </p>
                <a
                  href={RESORT_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs uppercase tracking-wider text-[#D5E5D1] hover:underline"
                >
                  Instagram: {RESORT_INFO.instagramHandle}
                </a>
              </div>
            </div>
          </div>

          {/* Map + Contact Form Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-6 bg-[#161616] border border-white/15 overflow-hidden flex flex-col">
              <div className="p-6 border-b border-white/10 flex items-center justify-between gap-4">
                <div>
                  <h2 className="font-serif-display text-2xl font-semibold text-white">
                    Resort Location Map
                  </h2>
                  <p className="text-xs text-white/65 mt-1">
                    {RESORT_INFO.shortAddress}
                  </p>
                </div>
                <a
                  href={RESORT_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs uppercase tracking-wider bg-[#52614E] hover:bg-[#6D7C6A] text-white px-4 py-2 shrink-0 transition-colors"
                >
                  Directions
                </a>
              </div>
              <div className="flex-1 min-h-[380px] lg:min-h-[480px] bg-[#0d0d0d]">
                <iframe
                  title="GrandLivet Resort Wayanad Google Map"
                  src={RESORT_INFO.googleMapsEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: "420px" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            <div className="lg:col-span-6 bg-[#404B3D] border border-white/15 p-7 sm:p-10">
              <SectionTitle
                eyebrow="Get In Touch"
                title="Contact With Us"
                description="Share your preferred check-in dates, number of guests, or room preference. Send instantly via WhatsApp or Email."
              />
              <div className="mt-7">
                <ContactForm variant="sage" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
