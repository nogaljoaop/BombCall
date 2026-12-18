// Cartão "Leitura do Jogo" com o resultado de computeInsight.
import type { Insight } from "../lib/insight";

export default function InsightCard({ insight, className = "" }: { insight: Insight; className?: string }) {
  return (
    <div className={`p-3 rounded-xl bg-[#13202c] border border-[#2a3d52] ${className}`}>
      <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#f0b638] mb-0.5">{insight.title}</div>
      <p className="text-sm text-[#c5d4e2] leading-snug">{insight.text}</p>
    </div>
  );
}
