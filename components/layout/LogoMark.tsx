import Link from "next/link";
import { cn } from "@/lib/cn";

type Props = {
  href?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
};

const SIZES = {
  sm: { icon: "text-lg", text: "text-sm" },
  md: { icon: "text-2xl", text: "text-base" },
  lg: { icon: "text-3xl", text: "text-lg" },
};

export function LogoMark({ href = "/", size = "md", className }: Props) {
  const s = SIZES[size];
  const inner = (
    <span className={cn("flex items-center gap-2 font-bold", className)}>
      <span
        aria-hidden
        className={cn(
          s.icon,
          "bg-gradient-to-br from-brand-500 to-accent-500 bg-clip-text text-transparent"
        )}
      >
        ✦
      </span>
      <span className={s.text}>Kitudacbiet</span>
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
