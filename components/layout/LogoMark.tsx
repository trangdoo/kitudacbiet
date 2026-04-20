import Link from "next/link";
import { cn } from "@/lib/cn";

type Props = {
  href?: string;
  size?: "sm" | "md" | "lg";
  avatarSrc?: string;
  className?: string;
};

const SIZES = {
  sm: { avatar: "h-7 w-7 text-base", text: "text-sm" },
  md: { avatar: "h-10 w-10 text-xl", text: "text-lg" },
  lg: { avatar: "h-12 w-12 text-2xl", text: "text-xl" },
};

export function LogoMark({ href = "/", size = "md", avatarSrc, className }: Props) {
  const s = SIZES[size];
  const inner = (
    <span className={cn("group flex items-center gap-2.5 font-bold", className)}>
      <span
        aria-hidden
        className={cn(
          s.avatar,
          "inline-flex items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-brand-500 to-accent-500 text-white shadow-sm ring-1 ring-black/5",
          "transition-transform duration-300 ease-out group-hover:scale-110 group-hover:rotate-[8deg] group-hover:shadow-md"
        )}
      >
        {avatarSrc ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={avatarSrc} alt="Logo" className="h-full w-full object-cover" />
        ) : (
          <span className="leading-none"></span>
        )}
      </span>
      <span
        className={cn(
          s.text,
          "text-inherit transition-opacity duration-300 group-hover:opacity-80"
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
