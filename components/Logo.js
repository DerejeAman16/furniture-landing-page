import Image from "next/image";

export function Logo({ className = "", priority = false }) {
  return (
    <Image
      src="/images/logo/yusra-home-logo.png"
      alt="Yusra Home — Luxury Furniture"
      width={150}
      height={150}
      priority={priority}
      className={`h-16 w-24 rounded-sm object-cover object-center mix-blend-multiply md:h-[72px] md:w-28 ${className}`}
    />
  );
}
