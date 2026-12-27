// Botão de ação sem volta: o primeiro toque troca o botão por "Cancelar" + confirmação ao lado.
// "Cancelar" ocupa o lugar do botão original, então um duplo clique nunca confirma.
import { useEffect, useRef, useState } from "react";

interface Props {
  label: string;
  question: string;
  confirm: string;
  className: string;
  confirmClass: string;
  onConfirm: () => void;
}

export default function ConfirmButton({ label, question, confirm, className, confirmClass, onConfirm }: Props) {
  const [asking, setAsking] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const moved = useRef(false);
  // O botão focado é trocado por outro: leva o foco junto para quem usa teclado.
  useEffect(() => {
    if (moved.current) button.current?.focus();
  }, [asking]);
  const ask = (v: boolean) => {
    moved.current = true;
    setAsking(v);
  };
  if (!asking)
    return (
      <button ref={button} type="button" className={className} onClick={() => ask(true)}>
        {label}
      </button>
    );
  return (
    <div role="group" aria-label={question} className="confirm">
      <button key="cancel" ref={button} type="button" className="button" onClick={() => ask(false)}>
        Cancelar
      </button>
      <button
        type="button"
        className={confirmClass}
        onClick={() => {
          ask(false);
          onConfirm();
        }}
      >
        {confirm}
      </button>
    </div>
  );
}
