type SectionTextProps = {
  text: string;
  className?: string;
  backgroundClassName?: string;
  bgText?: string;
};

export default function SectionText({
  text,
  className,
  backgroundClassName,
  bgText,
}: SectionTextProps) {
  const titleClassName =
    `text-3xl relative font-semibold text-pink-200 md:text-8xl ${className ?? ""}`.trim();
  const shadowClassName =
    `absolute text-6xl lg:text-10xl text-[#1c1c1c] -z-10 opacity-15 transform -translate-x-1/2 whitespace-nowrap -translate-y-1/2 top-2 -bottom-2 md:bottom-14 left-1/2 text-shadow-pink-glow lg:text-shadow-pink-glow-desktop ${backgroundClassName ?? ""}`.trim();

  return (
    <h1 className={titleClassName}>
      {text}
      <span aria-hidden="true" className={shadowClassName}>
        {bgText ?? text}
      </span>
    </h1>
  );
}
