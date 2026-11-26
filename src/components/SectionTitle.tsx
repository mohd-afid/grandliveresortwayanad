interface SectionTitleProps {
  eyebrow: string;
  title: string;
  accentTitle?: string;
  description?: string;
  align?: "left" | "center";
  theme?: "dark" | "light";
}

export function SectionTitle({
  eyebrow,
  title,
  accentTitle,
  description,
  align = "left",
  theme = "dark",
}: SectionTitleProps) {
  const isCenter = align === "center";
  const isLight = theme === "light";

  return (
    <div className={isCenter ? "text-center mx-auto max-w-3xl" : ""}>
      <p
        className={`font-serif-display text-sm sm:text-base uppercase tracking-[0.14em] font-medium inline-flex items-center gap-2 mb-3 ${
          isLight ? "text-[#52614E]" : "text-[#D5E5D1]"
        }`}
      >
        <span aria-hidden="true">&#10230;</span>
        <span>{eyebrow}</span>
      </p>
      <h2
        className={`font-serif-display text-3xl sm:text-4xl lg:text-[44px] font-semibold leading-[1.15] ${
          isLight ? "text-[#161616]" : "text-white"
        }`}
      >
        {title}{" "}
        {accentTitle && (
          <span className={isLight ? "text-[#52614E]" : "text-[#D5E5D1]"}>
            {accentTitle}
          </span>
        )}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base sm:text-[17px] leading-relaxed ${
            isLight ? "text-[#616161]" : "text-white/65"
          } ${isCenter ? "mx-auto max-w-2xl" : "max-w-2xl"}`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
