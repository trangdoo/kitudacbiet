import { cn } from "@/lib/cn";

type Props = React.HTMLAttributes<HTMLDivElement> & {
  as?: keyof JSX.IntrinsicElements;
};

export function Container({ className, as: Tag = "div", ...rest }: Props) {
  return (
    <Tag
      className={cn("mx-auto w-full max-w-6xl px-4 sm:px-6", className)}
      {...(rest as object)}
    />
  );
}
