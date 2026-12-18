// "Execução Passo a Passo" da estratégia selecionada.
import type { Tactic } from "../data/types";

export default function TacticDetail({ tactic }: { tactic: Tactic }) {
  return (
    <div className="p-3.5 rounded-xl bg-[#16222f] border border-[#2a3d52] mb-3">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-xs font-extrabold uppercase tracking-widest text-[#f0b638]">Execução Passo a Passo</h3>
        <span className="text-[11px] font-bold text-[#8fa3b8]">{tactic.utils.length} utilitária(s) chave</span>
      </div>
      <ol className="space-y-1.5 pl-4 list-decimal text-[15px] leading-snug text-[#e2ecf5]">
        {tactic.steps.map((s, i) => (
          <li key={i}>{s}</li>
        ))}
      </ol>
    </div>
  );
}
