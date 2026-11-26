import type { Metadata } from "next";
import { Playfair_Display, Open_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { RESORT_INFO } from "@/data/resort";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-playfair",
  display: "swap",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-open-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(RESORT_INFO.baseUrl),
  title: {
    default: "GrandLivet Resort Wayanad | Luxury Mountain Resort in Vythiri",
    template: "%s | GrandLivet Resort Wayanad",
  },
  description:
    "GrandLivet Resort Wayanad by Dreams Holidays Group — a serene 3-star boutique resort in Settukunnu, Vythiri, Wayanad featuring mountain view studio villas, premium suites, and an infinity swimming pool.",
  keywords: [
    "GrandLivet Resort Wayanad",
    "Grand Live Resort Wayanad",
    "Vythiri resort",
    "Wayanad luxury resort",
    "mountain view resort Wayanad",
    "studio villa Wayanad",
    "Banasura Sagar Dam resort",
    "Dreams Holidays Group",
  ],
  authors: [{ name: RESORT_INFO.fullName }],
  creator: RESORT_INFO.parentCompany,
  publisher: RESORT_INFO.fullName,
  icons: {
    icon: "/images/logo.png",
    apple: "/images/logo.png",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: RESORT_INFO.baseUrl,
    siteName: RESORT_INFO.fullName,
    title: "GrandLivet Resort Wayanad | Luxury Mountain Resort in Vythiri",
    description:
      "Experience tranquil luxury at GrandLivet Resort Wayanad. Private mountain view studio villas, spacious family suites, infinity pool, and warm hospitality near Banasura Sagar Dam.",
    images: [
      {
        url: "/images/villa/suit.jpeg",
        width: 960,
        height: 1280,
        alt: "GrandLivet Resort Wayanad",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "GrandLivet Resort Wayanad | Luxury Mountain Resort in Vythiri",
    description:
      "Private studio villas, premium suites, infinity pool, and scenic Wayanad mountain views in Vythiri.",
    images: ["/images/villa/suit.jpeg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${openSans.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-[#161616] text-white font-sans-body">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
