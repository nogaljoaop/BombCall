// Ícones próprios das utilitárias, centrados em (0,0) numa caixa de 20x20. Usados no mapa e no painel.
import type { UtilType } from "../data/types";

export const UTIL_NAME: Record<UtilType, string> = { S: "Smoke", M: "Molotov", F: "Flash", H: "HE" };

const SHAPE: Record<UtilType, string> = {
  S: "M-5.5,5.5a4,4 0 0 1-.4-8a5.4,5.4 0 0 1 10.2-1.4a4.8,4.8 0 0 1 1.2,9.4z",
  M: "M.4,-8.5C1,-4.6 5.6,-2.6 5.6,2.4A5.6,5.4 0 0 1-5.6,2.4C-5.6,-.4 -4,-1.6 -3.6,-4.4C-1.8,-3.8 .2,-5.6 .4,-8.5Z",
  F: "M0,-8.5L1.7,-3.4L6,-6L3.4,-1.7L8.5,0L3.4,1.7L6,6L1.7,3.4L0,8.5L-1.7,3.4L-6,6L-3.4,1.7L-8.5,0L-3.4,-1.7L-6,-6L-1.7,-3.4Z",
  H: "M-5,2.6a5,5 0 1 0 10,0a5,5 0 1 0-10,0ZM-1.8,-3.6v-3.6h7v2h-3.4v1.6z",
};

/** Só o desenho, para usar dentro de outro SVG. */
export const UtilShape = ({ type }: { type: UtilType }) => <path d={SHAPE[type]} className={`util-${type}`} />;

export default function UtilIcon({ type }: { type: UtilType }) {
  return (
    <svg className="util-icon" viewBox="-10 -10 20 20" aria-hidden="true">
      <UtilShape type={type} />
    </svg>
  );
}
