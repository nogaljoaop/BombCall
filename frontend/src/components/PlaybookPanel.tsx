// Playbook: lado, bomb, tipo e lista de estratégias; a aberta mostra os passos e as utilitárias.
import type { Filter, MapData, Side, Site, Tactic, UiState, UtilType } from "../data/types";
import { TYPES } from "../lib/tactics";
import Segmented, { SIDES } from "./Segmented";
import UtilIcon, { UTIL_NAME } from "./UtilIcon";

interface Props {
  map: MapData;
  ui: UiState;
  tactics: Tactic[];
  open?: Tactic;
  insight: string | null;
  onSide: (s: Side) => void;
  onSite: (s: Site) => void;
  onFilter: (f: Filter) => void;
  onSelect: (name: string) => void;
  onUse: () => void;
}

export default function PlaybookPanel({ map, ui, tactics, open, insight, onSide, onSite, onFilter, onSelect, onUse }: Props) {
  const nameOf = (id: string) => map.callouts.find((c) => c.id === id)?.name ?? id;
  const types = (t: Tactic) => (["S", "M", "F", "H"] as UtilType[]).filter((u) => t.utils.some((x) => x.t === u));
  return (
    <>
      <div className="row">
        <Segmented label="Lado" value={ui.side} options={SIDES} onChange={onSide} />
        <Segmented
          label="Bomb"
          value={ui.site}
          options={[
            { value: "A", text: "Bomb A" },
            { value: "B", text: "Bomb B" },
          ]}
          onChange={onSite}
          className="grow"
        />
      </div>
      <div role="group" aria-label="Tipo de estratégia" className="filters">
        {TYPES[ui.side].map((f) => (
          <button key={f} type="button" aria-pressed={f === ui.filter} onClick={() => onFilter(f)}>
            {f}
          </button>
        ))}
      </div>

      {insight && <p className="insight">{insight}</p>}

      {tactics.length === 0 && <p className="empty">Nenhuma estratégia deste tipo no Bomb {ui.site}. Escolha outro tipo ou troque de bomb.</p>}
      <ul className="tactics">
        {tactics.map((t) => {
          const isOpen = t === open;
          return (
            <li key={t.name} className={isOpen ? "open" : ""}>
              <button type="button" aria-pressed={isOpen} onClick={() => onSelect(t.name)}>
                <span className="tactic-name">{t.name}</span>
                <span className="tactic-meta">
                  {t.type}, {t.meta}
                </span>
                <span className="tactic-utils">
                  {types(t).map((u) => (
                    <UtilIcon key={u} type={u} />
                  ))}
                </span>
              </button>
              {isOpen && (
                <div className="tactic-body">
                  <ol>
                    {t.steps.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ol>
                  <dl className="utils">
                    {types(t).map((u) => (
                      <div key={u}>
                        <dt>
                          <UtilIcon type={u} /> {UTIL_NAME[u]}
                        </dt>
                        <dd>{t.utils.filter((x) => x.t === u).map((x) => nameOf(x.c)).join(", ")}</dd>
                      </div>
                    ))}
                  </dl>
                  <button type="button" className="button" onClick={onUse}>
                    Registrar round com esta estratégia
                  </button>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </>
  );
}
