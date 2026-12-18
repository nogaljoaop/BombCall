// Aviso temporário (o estilo #toast vem do legado). O texto permanece durante a animação de saída.
export default function Toast({ message, visible }: { message: string; visible: boolean }) {
  return (
    <div
      id="toast"
      role="status"
      className={`px-4 py-2 rounded-xl bg-[#1d2d3d] border border-[#f0b638]/50 text-white text-sm font-bold shadow-xl ${visible ? "show" : ""}`}
    >
      {message}
    </div>
  );
}
