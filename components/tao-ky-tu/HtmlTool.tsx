"use client";

import { useMemo, useState } from "react";
import { useToast } from "@/store/toast";
import { cn } from "@/lib/cn";

const PRESETS: {
  name: string;
  color: string;
  strokeColor: string;
  strokeWidth: number;
  shadowColor: string;
  shadowBlur: number;
  shadowDistance: number;
  weight: string;
  family: string;
  size: number;
}[] = [
  { name: "Basic", color: "#0f172a", strokeColor: "#000000", strokeWidth: 0, shadowColor: "#000000", shadowBlur: 0, shadowDistance: 0, weight: "bold", family: "Inter, sans-serif", size: 32 },
  { name: "Roblox", color: "#00ff88", strokeColor: "#000000", strokeWidth: 2, shadowColor: "#000000", shadowBlur: 4, shadowDistance: 2, weight: "bold", family: "Impact, sans-serif", size: 32 },
  { name: "Neon", color: "#ff00ff", strokeColor: "#ffffff", strokeWidth: 1, shadowColor: "#ff00ff", shadowBlur: 12, shadowDistance: 0, weight: "bold", family: "Impact, sans-serif", size: 36 },
  { name: "Gold", color: "#ffd700", strokeColor: "#8b6914", strokeWidth: 2, shadowColor: "#000000", shadowBlur: 3, shadowDistance: 2, weight: "bold", family: "Georgia, serif", size: 36 },
  { name: "Rainbow", color: "#ff0080", strokeColor: "#000000", strokeWidth: 0, shadowColor: "#00bfff", shadowBlur: 8, shadowDistance: 0, weight: "bold", family: "Arial, sans-serif", size: 32 },
  { name: "3D Shadow", color: "#ffffff", strokeColor: "#000000", strokeWidth: 1, shadowColor: "#333333", shadowBlur: 0, shadowDistance: 4, weight: "bold", family: "Impact, sans-serif", size: 36 },
];

export function HtmlTool() {
  const [text, setText] = useState("Hello World");
  const [preset, setPreset] = useState(PRESETS[0]);
  const [color, setColor] = useState(preset.color);
  const [strokeColor, setStrokeColor] = useState(preset.strokeColor);
  const [strokeWidth, setStrokeWidth] = useState(preset.strokeWidth);
  const [shadowColor, setShadowColor] = useState(preset.shadowColor);
  const [shadowBlur, setShadowBlur] = useState(preset.shadowBlur);
  const [shadowDistance, setShadowDistance] = useState(preset.shadowDistance);
  const [size, setSize] = useState(preset.size);
  const [weight, setWeight] = useState<string>(preset.weight);
  const [family, setFamily] = useState<string>(preset.family);
  const [bg, setBg] = useState("#ffffff");
  const [tab, setTab] = useState<"html" | "css">("html");
  const push = useToast((s) => s.push);

  const applyPreset = (p: typeof PRESETS[number]) => {
    setPreset(p);
    setColor(p.color);
    setStrokeColor(p.strokeColor);
    setStrokeWidth(p.strokeWidth);
    setShadowColor(p.shadowColor);
    setShadowBlur(p.shadowBlur);
    setShadowDistance(p.shadowDistance);
    setSize(p.size);
    setWeight(p.weight);
    setFamily(p.family);
  };

  const previewStyle = useMemo<React.CSSProperties>(
    () => ({
      color,
      fontSize: `${size}px`,
      fontWeight: weight,
      fontFamily: family,
      WebkitTextStroke: `${strokeWidth}px ${strokeColor}`,
      textShadow: `${shadowDistance}px ${shadowDistance}px ${shadowBlur}px ${shadowColor}`,
    }),
    [color, size, weight, family, strokeWidth, strokeColor, shadowDistance, shadowBlur, shadowColor],
  );

  const cssBlock = useMemo(() => {
    return [
      `font-size: ${size}px;`,
      `font-weight: ${weight};`,
      `font-family: ${family};`,
      `color: ${color};`,
      `-webkit-text-stroke: ${strokeWidth}px ${strokeColor};`,
      `text-shadow: ${shadowDistance}px ${shadowDistance}px ${shadowBlur}px ${shadowColor};`,
    ].join("\n");
  }, [size, weight, family, color, strokeWidth, strokeColor, shadowDistance, shadowBlur, shadowColor]);

  const htmlBlock = useMemo(() => {
    const inline = [
      `font-size: ${size}px`,
      `font-weight: ${weight}`,
      `font-family: ${family}`,
      `color: ${color}`,
      `-webkit-text-stroke: ${strokeWidth}px ${strokeColor}`,
      `text-shadow: ${shadowDistance}px ${shadowDistance}px ${shadowBlur}px ${shadowColor}`,
    ].join("; ");
    return `<span style="${inline};">${text}</span>`;
  }, [size, weight, family, color, strokeWidth, strokeColor, shadowDistance, shadowBlur, shadowColor, text]);

  const handleCopy = async (content: string, label: string) => {
    try {
      await navigator.clipboard.writeText(content);
      push(`Đã copy: ${label}`, "success");
    } catch {
      push("Không thể copy", "error");
    }
  };

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[color:var(--text)]">
          Chữ HTML
        </h1>
        <p className="text-sm leading-relaxed text-[color:var(--muted)]">
          Tạo chữ cách điệu bằng CSS: màu, viền (stroke), đổ bóng (shadow), font, size. Xem trước trực tiếp và copy HTML/CSS dán ngay vào web, Roblox, Discord…
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Controls */}
        <div className="space-y-4 rounded-2xl border border-[color:var(--border)] bg-[color:var(--panel)] p-5 shadow-sm">
          <label className="flex flex-col gap-1.5 text-sm">
            <span className="font-medium text-[color:var(--text)]">Văn bản</span>
            <input
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="h-10 rounded-lg border border-[color:var(--border)] bg-[color:var(--panel-alt)] px-3 text-sm text-[color:var(--text)] placeholder:text-[color:var(--muted)] outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
            />
          </label>

          <div>
            <div className="mb-2 text-sm font-medium text-[color:var(--text)]">
              Preset nhanh
            </div>
            <div className="grid grid-cols-3 gap-2">
              {PRESETS.map((p) => (
                <button
                  key={p.name}
                  type="button"
                  onClick={() => applyPreset(p)}
                  className={cn(
                    "rounded-lg border px-3 py-2 text-xs font-semibold transition-all duration-200 active:scale-95",
                    preset.name === p.name
                      ? "border-accent-500 bg-accent-500/20 text-accent-300"
                      : "border-[color:var(--border)] bg-[color:var(--panel-alt)] text-[color:var(--text)] hover:border-accent-500 hover:text-accent-300",
                  )}
                >
                  {p.name}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <ColorInput label="Màu chữ" value={color} onChange={setColor} />
            <ColorInput label="Màu viền" value={strokeColor} onChange={setStrokeColor} />
          </div>

          <RangeInput label="Độ dày viền" min={0} max={10} value={strokeWidth} onChange={setStrokeWidth} unit="px" />

          <div className="grid grid-cols-2 gap-3">
            <ColorInput label="Màu shadow" value={shadowColor} onChange={setShadowColor} />
            <ColorInput label="Nền preview" value={bg} onChange={setBg} />
          </div>
          <RangeInput label="Shadow blur" min={0} max={30} value={shadowBlur} onChange={setShadowBlur} unit="px" />
          <RangeInput label="Shadow distance" min={0} max={20} value={shadowDistance} onChange={setShadowDistance} unit="px" />
          <RangeInput label="Cỡ chữ" min={12} max={96} value={size} onChange={setSize} unit="px" />

          <div className="grid grid-cols-2 gap-3">
            <label className="flex flex-col gap-1.5 text-sm">
              <span className="font-medium text-[color:var(--text)]">Weight</span>
              <select
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className="h-10 rounded-lg border border-[color:var(--border)] bg-[color:var(--panel-alt)] px-3 text-sm text-[color:var(--text)] outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
              >
                <option value="300">Light</option>
                <option value="400">Regular</option>
                <option value="500">Medium</option>
                <option value="600">Semibold</option>
                <option value="bold">Bold</option>
                <option value="900">Black</option>
              </select>
            </label>
            <label className="flex flex-col gap-1.5 text-sm">
              <span className="font-medium text-[color:var(--text)]">Font family</span>
              <select
                value={family}
                onChange={(e) => setFamily(e.target.value)}
                className="h-10 rounded-lg border border-[color:var(--border)] bg-[color:var(--panel-alt)] px-3 text-sm text-[color:var(--text)] outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
              >
                <option value="Inter, sans-serif">Inter</option>
                <option value="Arial, sans-serif">Arial</option>
                <option value="Impact, sans-serif">Impact</option>
                <option value="Georgia, serif">Georgia</option>
                <option value="'Times New Roman', serif">Times New Roman</option>
                <option value="'Courier New', monospace">Courier New</option>
                <option value="Verdana, sans-serif">Verdana</option>
              </select>
            </label>
          </div>
        </div>

        {/* Preview + code */}
        <div className="space-y-4">
          <div
            className="flex min-h-[160px] items-center justify-center rounded-2xl border border-[color:var(--border)] p-6 shadow-sm transition-colors"
            style={{ background: bg }}
          >
            <span style={previewStyle} className="break-words text-center">
              {text || "Nhập văn bản..."}
            </span>
          </div>

          <div className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--panel)] p-4 shadow-sm">
            <div className="mb-3 flex items-center gap-2">
              <TabBtn active={tab === "html"} onClick={() => setTab("html")}>HTML</TabBtn>
              <TabBtn active={tab === "css"} onClick={() => setTab("css")}>CSS</TabBtn>
              <button
                type="button"
                onClick={() =>
                  handleCopy(tab === "html" ? htmlBlock : cssBlock, tab.toUpperCase())
                }
                className="ml-auto inline-flex h-8 items-center gap-1.5 rounded-md bg-accent-500 px-3 text-xs font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-600 active:scale-95"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5">
                  <rect x="9" y="9" width="13" height="13" rx="2" />
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                </svg>
                Copy
              </button>
            </div>
            <pre className="overflow-x-auto rounded-lg bg-slate-900 p-4 text-xs leading-relaxed text-slate-100">
              <code>{tab === "html" ? htmlBlock : cssBlock}</code>
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}

function TabBtn({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "h-8 rounded-md px-3 text-xs font-semibold transition-colors",
        active
          ? "bg-brand-600 text-white"
          : "bg-[color:var(--panel-alt)] text-[color:var(--muted)] hover:bg-[color:var(--border)] hover:text-[color:var(--text)]",
      )}
    >
      {children}
    </button>
  );
}

function ColorInput({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <label className="flex flex-col gap-1.5 text-sm">
      <span className="font-medium text-[color:var(--text)]">{label}</span>
      <div className="flex gap-2">
        <input
          type="color"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="h-10 w-12 shrink-0 cursor-pointer rounded-lg border border-[color:var(--border)] bg-[color:var(--panel-alt)]"
        />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="h-10 w-full rounded-lg border border-[color:var(--border)] bg-[color:var(--panel-alt)] px-3 text-sm text-[color:var(--text)] placeholder:text-[color:var(--muted)] outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
        />
      </div>
    </label>
  );
}

function RangeInput({
  label,
  min,
  max,
  value,
  onChange,
  unit,
}: {
  label: string;
  min: number;
  max: number;
  value: number;
  onChange: (v: number) => void;
  unit?: string;
}) {
  return (
    <label className="flex flex-col gap-1.5 text-sm">
      <span className="flex items-center justify-between text-[color:var(--text)]">
        <span className="font-medium">{label}</span>
        <span className="text-xs text-brand-300">
          {value}
          {unit}
        </span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-2 w-full cursor-pointer accent-accent-500"
      />
    </label>
  );
}
