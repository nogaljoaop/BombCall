// Lista de mapas: cada um com a própria silhueta.
import { useEffect, useRef } from "react";
import { MAPS, MAP_NAMES } from "../data";
import type { MapName } from "../data/types";

export default function MapRail({ current, onSelect }: { current: MapName; onSelect: (m: MapName) => void }) {
  const rail = useRef<HTMLElement>(null);
  // No celular a lista rola de lado: garante que o mapa atual apareça ao abrir.
  useEffect(() => {
    const active = rail.current?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (active) rail.current!.scrollLeft = active.offsetLeft - rail.current!.clientWidth / 2 + active.offsetWidth / 2;
  }, [current]);
  return (
    <nav ref={rail} className="rail" aria-label="Mapas">
      {MAP_NAMES.map((name) => (
        <button key={name} type="button" aria-pressed={name === current} onClick={() => onSelect(name)}>
          <svg viewBox={MAPS[name].geometry.viewBox.join(" ")} aria-hidden="true">
            <path d={MAPS[name].geometry.floor} fillRule="evenodd" />
          </svg>
          <span>{name}</span>
        </button>
      ))}
    </nav>
  );
}
