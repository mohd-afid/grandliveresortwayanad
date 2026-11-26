import Link from "next/link";
import Image from "next/image";

interface PageBreadcrumbProps {
  title: string;
  subtitle?: string;
  bannerImage: string;
  bannerAlt: string;
  parentCrumb?: { label: string; href: string };
}

export function PageBreadcrumb({
  title,
  subtitle,
  bannerImage,
  bannerAlt,
  parentCrumb,
}: PageBreadcrumbProps) {
  return (
    <section className="relative flex items-center justify-center pt-40 pb-24 sm:pt-48 sm:pb-32 overflow-hidden bg-[#161616] border-b border-white/10">
      <Image
        src={bannerImage}
        alt={bannerAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover object-center opacity-50"
      />
      <div
        className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/55 to-[#161616]"
        aria-hidden="true"
      />
      <div className="relative z-10 mx-auto max-w-[1140px] px-4 text-center">
        <h1 className="font-serif-display text-4xl sm:text-5xl lg:text-[54px] font-semibold text-white mb-5">
          {title}
        </h1>
        {subtitle && (
          <p className="max-w-2xl mx-auto text-base sm:text-lg text-white/80 mb-6">
            {subtitle}
          </p>
        )}
        <nav aria-label="Breadcrumb">
          <ul className="inline-flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm uppercase tracking-[0.25em] text-white/90 list-none m-0 p-0">
            <li>
              <Link href="/" className="hover:text-[#D5E5D1] transition-colors">
                Home
              </Link>
            </li>
            <li aria-hidden="true" className="text-[#D5E5D1]">
              &rsaquo;
            </li>
            {parentCrumb && (
              <>
                <li>
                  <Link
                    href={parentCrumb.href}
                    className="hover:text-[#D5E5D1] transition-colors"
                  >
                    {parentCrumb.label}
                  </Link>
                </li>
                <li aria-hidden="true" className="text-[#D5E5D1]">
                  &rsaquo;
                </li>
              </>
            )}
            <li className="text-[#D5E5D1]">{title}</li>
          </ul>
        </nav>
      </div>
    </section>
  );
}
