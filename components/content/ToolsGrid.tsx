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
        "group rounded-xl border border-[color:var(--border)] bg-white p-5 shadow-sm",
        "transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:border-accent-500 hover:shadow-lg hover:shadow-accent-500/20"
      )}
    >
      <div className="text-3xl mb-2 transition-transform duration-300 group-hover:scale-110">
        {tool.icon}
      </div>
      <h3 className="inline-block origin-left font-semibold mb-1 text-[color:var(--text)] transition-all duration-300 group-hover:scale-105 group-hover:text-accent-600">
        {tool.title}
      </h3>
      <p className="text-sm text-[color:var(--muted)] mb-3">{tool.description}</p>
      <span className="text-sm font-medium text-brand-600 transition-all duration-300 group-hover:text-accent-600 group-hover:translate-x-1 inline-block">
        {tool.cta ?? "Xem ngay"} →
      </span>
    </Link>
  );
}
