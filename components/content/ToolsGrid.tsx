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
        "transition-all hover:-translate-y-1 hover:border-brand-500 hover:shadow-lg hover:shadow-brand-500/10"
      )}
    >
      <div className="text-3xl mb-2">{tool.icon}</div>
      <h3 className="font-semibold mb-1 text-[color:var(--text)]">{tool.title}</h3>
      <p className="text-sm text-[color:var(--muted)] mb-3">{tool.description}</p>
      <span className="text-sm font-medium text-brand-600 group-hover:text-accent-600">
        {tool.cta ?? "Xem ngay"} →
      </span>
    </Link>
  );
}
