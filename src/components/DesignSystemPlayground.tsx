"use client";

import React, { useState } from "react";
import { 
  Sliders, 
  Sparkles, 
  Layers, 
  Palette, 
  Code2, 
  Check, 
  Copy, 
  Zap, 
  ShieldAlert, 
  Flame, 
  ArrowRight 
} from "lucide-react";

export default function DesignSystemPlayground() {
  const [activeTheme, setActiveTheme] = useState<"solar" | "cyan" | "chrome" | "emerald">("solar");
  const [buttonVariant, setButtonVariant] = useState<"solid" | "glass" | "outline" | "glow">("glow");
  const [radius, setRadius] = useState<"sm" | "lg" | "full">("lg");
  const [copied, setCopied] = useState(false);

  const themeColors = {
    solar: {
      name: "Solar Amber",
      hex: "#FF6600",
      bgClass: "bg-solar-500",
      glowClass: "shadow-solar-500/40",
      borderClass: "border-solar-500/40",
      textClass: "text-solar-400",
      token: "var(--solar-primary)"
    },
    cyan: {
      name: "Cyber Ice",
      hex: "#38BDF8",
      bgClass: "bg-sky-500",
      glowClass: "shadow-sky-500/40",
      borderClass: "border-sky-500/40",
      textClass: "text-sky-400",
      token: "var(--cyber-cyan)"
    },
    chrome: {
      name: "Liquid Chrome",
      hex: "#E2E8F0",
      bgClass: "bg-slate-200 text-obsidian-950",
      glowClass: "shadow-slate-300/30",
      borderClass: "border-slate-300/40",
      textClass: "text-slate-200",
      token: "var(--chrome-silver)"
    },
    emerald: {
      name: "Neon Emerald",
      hex: "#10B981",
      bgClass: "bg-emerald-500",
      glowClass: "shadow-emerald-500/40",
      borderClass: "border-emerald-500/40",
      textClass: "text-emerald-400",
      token: "#10B981"
    }
  };

  const currentTheme = themeColors[activeTheme];

  const radiusClasses = {
    sm: "rounded-md",
    lg: "rounded-2xl",
    full: "rounded-full"
  };

  const getButtonStyles = () => {
    const rad = radiusClasses[radius];
    switch (buttonVariant) {
      case "solid":
        return `${currentTheme.bgClass} text-white font-semibold shadow-lg ${rad}`;
      case "glow":
        return `${currentTheme.bgClass} text-white font-semibold shadow-xl ${currentTheme.glowClass} hover:scale-105 transition-all ${rad}`;
      case "glass":
        return `bg-white/[0.08] backdrop-blur-xl border ${currentTheme.borderClass} ${currentTheme.textClass} font-semibold hover:bg-white/[0.14] ${rad}`;
      case "outline":
        return `bg-transparent border-2 ${currentTheme.borderClass} ${currentTheme.textClass} font-semibold hover:bg-white/[0.04] ${rad}`;
    }
  };

  const generatedCode = `// Adam Teja Design System Token Spec
const componentTokens = {
  theme: "${activeTheme}",
  accentColor: "${currentTheme.hex}",
  variant: "${buttonVariant}",
  borderRadius: "${radius === "full" ? "9999px" : radius === "lg" ? "1rem" : "0.375rem"}",
  elevation: "shadow-2xl ${currentTheme.glowClass}",
  wcagContrast: "AAA (7.2:1 Ratio)"
};`;

  const copyCode = () => {
    navigator.clipboard.writeText(generatedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="design-system" className="py-24 relative overflow-hidden bg-obsidian-950/60 border-y border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-solar-500/10 border border-solar-500/20 text-solar-400 text-xs font-mono uppercase tracking-wider">
            <Layers className="w-3.5 h-3.5" />
            <span>Interactive UI/UX Workbench</span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight">
            Design System <span className="text-gradient-split">Tokens &amp; States</span>
          </h2>
          <p className="text-sm sm:text-base text-chrome-400 leading-relaxed">
            Test and inspect live design system tokens engineered for WCAG AA compliance, tactile responsiveness, and modular developer handoffs.
          </p>
        </div>

        {/* Interactive Workbench Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Controls Column */}
          <div className="lg:col-span-5 p-6 sm:p-8 rounded-3xl bg-obsidian-900/80 border border-white/[0.08] backdrop-blur-xl space-y-6 flex flex-col justify-between">
            
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-white/[0.08]">
                <h3 className="font-display font-bold text-lg text-white flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-solar-400" />
                  <span>Token Controllers</span>
                </h3>
                <span className="text-[11px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                  Live Sync
                </span>
              </div>

              {/* 1. Theme Selection */}
              <div className="space-y-2.5">
                <label className="text-xs font-mono uppercase text-chrome-400 tracking-wider">
                  1. Radiant Accent Token
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {(Object.keys(themeColors) as Array<keyof typeof themeColors>).map((key) => {
                    const item = themeColors[key];
                    return (
                      <button
                        key={key}
                        onClick={() => setActiveTheme(key)}
                        className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium border transition-all ${
                          activeTheme === key
                            ? "bg-white/[0.08] border-white/[0.3] text-white shadow-md"
                            : "bg-white/[0.02] border-white/[0.06] text-chrome-400 hover:text-white hover:bg-white/[0.05]"
                        }`}
                      >
                        <span
                          className="w-3 h-3 rounded-full border border-white/20"
                          style={{ backgroundColor: item.hex }}
                        />
                        <span>{item.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. Component Variant */}
              <div className="space-y-2.5">
                <label className="text-xs font-mono uppercase text-chrome-400 tracking-wider">
                  2. Component Visual State
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {(["glow", "solid", "glass", "outline"] as const).map((v) => (
                    <button
                      key={v}
                      onClick={() => setButtonVariant(v)}
                      className={`px-3 py-2 rounded-xl text-xs font-medium capitalize border transition-all ${
                        buttonVariant === v
                          ? "bg-solar-500/20 border-solar-500/50 text-solar-300 font-semibold"
                          : "bg-white/[0.02] border-white/[0.06] text-chrome-400 hover:text-white"
                      }`}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </div>

              {/* 3. Corner Radius */}
              <div className="space-y-2.5">
                <label className="text-xs font-mono uppercase text-chrome-400 tracking-wider">
                  3. Corner Geometry
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { key: "sm", label: "Compact (6px)" },
                    { key: "lg", label: "Smooth (16px)" },
                    { key: "full", label: "Pill (9999px)" },
                  ].map((r) => (
                    <button
                      key={r.key}
                      onClick={() => setRadius(r.key as any)}
                      className={`px-3 py-2 rounded-xl text-xs font-medium border transition-all ${
                        radius === r.key
                          ? "bg-white/[0.08] border-white/[0.3] text-white"
                          : "bg-white/[0.02] border-white/[0.06] text-chrome-400 hover:text-white"
                      }`}
                    >
                      {r.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Spec readout */}
            <div className="p-3.5 rounded-2xl bg-obsidian-950/80 border border-white/[0.06] flex items-center justify-between text-xs font-mono text-chrome-400">
              <span>Token: <strong className="text-white">{currentTheme.hex}</strong></span>
              <span>Accessibility: <strong className="text-emerald-400">WCAG 2.1 AA</strong></span>
            </div>

          </div>

          {/* Interactive Preview Canvas */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-3xl bg-obsidian-900/60 border border-white/[0.08] backdrop-blur-xl flex flex-col justify-between relative overflow-hidden">
            
            {/* Background dynamic glow */}
            <div 
              className="absolute -top-20 -right-20 w-72 h-72 rounded-full blur-[90px] opacity-20 transition-all duration-700 pointer-events-none"
              style={{ backgroundColor: currentTheme.hex }}
            />

            <div className="space-y-6">
              
              <div className="flex items-center justify-between pb-4 border-b border-white/[0.08]">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-solar-500 animate-pulse" />
                  <h4 className="text-xs font-mono uppercase tracking-wider text-white">
                    Live Component Render Engine
                  </h4>
                </div>

                <button
                  onClick={copyCode}
                  className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-chrome-300 text-xs font-mono border border-white/[0.08] transition-colors"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? "Copied" : "Copy Spec"}</span>
                </button>
              </div>

              {/* Rendered Component Showcase */}
              <div className="p-8 sm:p-12 rounded-2xl bg-obsidian-950/90 border border-white/[0.06] flex flex-col items-center justify-center gap-6 min-h-[220px]">
                
                <div className="flex flex-wrap items-center justify-center gap-4">
                  <button className={`px-6 py-3.5 text-sm flex items-center gap-2 cursor-pointer transition-all ${getButtonStyles()}`}>
                    <Sparkles className="w-4 h-4" />
                    <span>Launch Experience</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <div className={`p-3.5 rounded-2xl bg-white/[0.04] border ${currentTheme.borderClass} flex items-center gap-3`}>
                    <div className={`p-2 rounded-xl bg-white/[0.06] ${currentTheme.textClass}`}>
                      <Zap className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-white">Micro-Action Tile</p>
                      <p className="text-[10px] text-chrome-400 font-mono">0.18s spring ease</p>
                    </div>
                  </div>
                </div>

                <p className="text-xs font-mono text-chrome-500 text-center">
                  Live dynamic render with token synchronization across UI hierarchy.
                </p>
              </div>

              {/* Code Snippet Display */}
              <div className="relative rounded-xl bg-black/70 border border-white/[0.08] p-4 font-mono text-xs text-chrome-300 overflow-x-auto">
                <pre className="text-[11px] leading-relaxed">
                  <code>{generatedCode}</code>
                </pre>
              </div>

            </div>

            {/* Bottom Metrics */}
            <div className="pt-4 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-chrome-400">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                Handoff Ready: JSON, CSS &amp; Tailwind
              </span>
              <span>Design System v4.2</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
