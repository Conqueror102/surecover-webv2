import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/config/site";

type LogoProps = {
  className?: string;
  /** Adjust the outline for use on dark backgrounds. */
  inverted?: boolean;
};

/** sureCova brand mark. */
export function Logo({ className, inverted = false }: LogoProps) {
  return (
    <Link
      href="/"
      aria-label={siteConfig.name}
      className={cn("inline-flex items-center", className)}
    >
      <span
        className={cn(
          "relative block h-10 w-10 overflow-hidden rounded-full ring-1",
          inverted ? "ring-white/15" : "ring-brand-100"
        )}
      >
        <Image
          src="/logo.png"
          alt=""
          fill
          sizes="256px"
          priority
          className="object-cover scale-[1.25]"
        />
      </span>
      <span
        className={cn(
          "ml-2 text-lg font-semibold tracking-normal",
          inverted ? "text-white" : "text-brand-950"
        )}
      >
        sure<span className="text-brand-500">cova</span>
      </span>
      <span className="sr-only">{siteConfig.name}</span>
    </Link>
  );
}
