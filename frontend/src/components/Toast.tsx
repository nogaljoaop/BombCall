// Aviso temporário. O texto permanece durante a animação de saída.
export default function Toast({ message, visible }: { message: string; visible: boolean }) {
  return (
    <div role="status" className={visible ? "toast show" : "toast"}>
      {message}
    </div>
  );
}
