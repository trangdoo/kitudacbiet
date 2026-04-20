import Link from "next/link";
import { cn } from "@/lib/cn";

type Props = {
  href?: string;
  size?: "sm" | "md" | "lg";
  avatarSrc?: string;
  className?: string;
};

const SIZES = {
  sm: { avatar: "h-10 w-10", text: "text-base" },
  md: { avatar: "h-14 w-14", text: "text-xl" },
  lg: { avatar: "h-16 w-16", text: "text-2xl" },
};

const DEFAULT_LOGO = "/assets/logo.png";

export function LogoMark({ href = "/", size = "md", avatarSrc, className }: Props) {
  const s = SIZES[size];
  const src = avatarSrc ?? DEFAULT_LOGO;
  const inner = (
    <span className={cn("group flex items-center gap-2.5 font-bold", className)}>
      <span
        aria-hidden
        className={cn(
          s.avatar,
          "inline-flex shrink-0 items-center justify-center overflow-hidden",
          "transition-transform duration-300 ease-out group-hover:scale-110 group-hover:rotate-[6deg]",
        )}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt="kitudacbiet.tv"
          className="h-full w-full object-contain"
        />
      </span>
      <span
        className={cn(
          s.text,
          "text-inherit transition-opacity duration-300 group-hover:opacity-80",
        )}
      >
        kitudacbiet.tv
      </span>
    </span>
  );
  return href ? (
    <Link href={href} className="inline-flex shrink-0">
      {inner}
    </Link>
  ) : (
    inner
  );
}
