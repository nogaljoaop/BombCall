// Painel da aba Fim do Round: alvo, ação, salvar/desfazer, leitura e zerar histórico.
import type { MarkAction, MarkTarget } from "../data/types";
import type { Insight } from "../lib/insight";
import InsightCard from "./InsightCard";

interface Props {
  target: MarkTarget;
  action: MarkAction;
  armedReset: boolean;
  insight: Insight;
  onTarget: (t: MarkTarget) => void;
  onAction: (a: MarkAction) => void;
  onSave: () => void;
  onUndo: () => void;
  onReset: () => void;
}

const off = "bg-[#16222f] border-[#2a3d52] text-[#9eb2c6]";

export default function RoundPanel({ target, action, armedReset, insight, onTarget, onAction, onSave, onUndo, onReset }: Props) {
  return (
    <section>
      <div className="grid grid-cols-2 gap-2 mb-2">
        <button
          type="button"
          aria-pressed={target === "enemy"}
          onClick={() => onTarget("enemy")}
          className={`py-2.5 px-3 rounded-xl border font-bold text-sm flex items-center justify-center gap-2 transition ${
            target === "enemy" ? "bg-[#ff4d4f]/20 border-[#ff4d4f] text-white" : off
          }`}
        >
          <span className="w-3 h-3 rounded-full bg-[#ff4d4f]"></span>
          Inimigo (Vermelha)
        </button>
        <button
          type="button"
          aria-pressed={target === "ally"}
          onClick={() => onTarget("ally")}
          className={`py-2.5 px-3 rounded-xl border font-bold text-sm flex items-center justify-center gap-2 transition ${
            target === "ally" ? "bg-[#3b82f6]/20 border-[#3b82f6] text-white" : off
          }`}
        >
          <span className="w-3 h-3 rounded-full bg-[#3b82f6]"></span>
          Amigo Morto (Azul)
        </button>
      </div>

      <div className="grid grid-cols-2 gap-2 mb-3">
        <button
          type="button"
          aria-pressed={action === "add"}
          onClick={() => onAction("add")}
          className={`py-2.5 rounded-xl border font-extrabold text-sm transition ${
            action === "add" ? "bg-[#22c55e]/20 border-[#22c55e] text-[#4ade80]" : off
          }`}
        >
          + ADICIONAR
        </button>
        <button
          type="button"
          aria-pressed={action === "del"}
          onClick={() => onAction("del")}
          className={`py-2.5 rounded-xl border font-extrabold text-sm transition ${
            action === "del" ? "bg-[#f0b638]/20 border-[#f0b638] text-[#f0b638]" : off
          }`}
        >
          − APAGAR
        </button>
      </div>

      <div className="grid grid-cols-2 gap-2 mb-3">
        <button
          type="button"
          onClick={onSave}
          className="py-3 rounded-xl bg-[#f0b638] text-[#0d141c] font-extrabold text-sm shadow-lg shadow-[#f0b638]/15 active:scale-95 transition"
        >
          Salvar Round
        </button>
        <button
          type="button"
          onClick={onUndo}
          className="py-3 rounded-xl bg-[#16222f] border border-[#2a3d52] text-white font-bold text-sm active:scale-95 transition"
        >
          Apagar Último
        </button>
      </div>

      <InsightCard insight={insight} className="mb-3" />

      <button
        type="button"
        onClick={onReset}
        className={`w-full py-2.5 rounded-xl border text-xs font-bold uppercase tracking-wider transition ${
          armedReset ? "bg-[#ff4d4f] border-[#ff4d4f] text-white" : "bg-transparent border-[#2a3d52] text-[#8fa3b8]"
        }`}
      >
        {armedReset ? "Toque novamente para zerar partida" : "Nova Partida (Zerar Histórico)"}
      </button>
    </section>
  );
}
