// Casca mínima: alterna entre a tela inicial e o playbook conforme UiState.screen.
// As telas reais entram nas histórias de usuário (US1 em diante).
import { useBombCallState } from "./state/useBombCallState";

export default function App() {
  const [state, dispatch] = useBombCallState();
  const { screen } = state.ui;

  return (
    <main className="max-w-[520px] mx-auto p-5">
      {screen === "home" ? (
        <button onClick={() => dispatch({ type: "goto", screen: "app" })}>Entrar no playbook</button>
      ) : (
        <button onClick={() => dispatch({ type: "goto", screen: "home" })}>Início</button>
      )}
    </main>
  );
}
