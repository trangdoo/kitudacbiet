import Link from "next/link";
import { cn } from "@/lib/cn";

export type Tool = {
  href: string;
  icon: string;
  title: string;
  description: string;
  cta?: string;
};

export function ToolsGrid({ tools, className }: { tools: Tool[]; className?: string }) {
  return (
    <div
      className={cn(
        "grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
        className
      )}
    >
      {tools.map((tool) => (
        <ToolCard key={tool.href} tool={tool} />
      ))}
    </div>
  );
}

function ToolCard({ tool }: { tool: Tool }) {
  return (
    <Link
      href={tool.href}
      className={cn(
        "card-dark group block rounded-xl p-5",
        "transition-all duration-300",
      )}
    >
      <div className="relative z-[1]">
        <div className="mb-2 text-3xl transition-transform duration-300 group-hover:scale-110">
          {tool.icon}
        </div>
        <h3 className="mb-1 inline-block origin-left text-lg font-semibold text-white transition-all duration-300 group-hover:scale-105 group-hover:text-accent-400">
          {tool.title}
        </h3>
        <p className="mb-3 text-sm text-slate-400">{tool.description}</p>
        <span className="inline-block text-sm font-medium text-brand-300 transition-all duration-300 group-hover:translate-x-1 group-hover:text-accent-400">
          {tool.cta ?? "Xem ngay"} →
        </span>
      </div>
    </Link>
  );
}
