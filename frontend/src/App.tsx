// Alterna entre a tela inicial e o playbook conforme UiState.screen e liga as ações ao estado.
import { useCallback, useEffect, useRef, useState } from "react";
import { useBombCallState } from "./state/useBombCallState";
import HomeScreen from "./components/HomeScreen";
import AppScreen from "./components/AppScreen";
import Toast from "./components/Toast";

export default function App() {
  const [{ persisted, ui }, dispatch] = useBombCallState();
  // Aviso temporário de 2 segundos, como no legado.
  const [toast, setToast] = useState({ message: "", visible: false });
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const showToast = (msg: string) => {
    setToast({ message: msg, visible: true });
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast((t) => ({ ...t, visible: false })), 2000);
  };
  useEffect(() => () => clearTimeout(timer.current), []);
  // Estável entre renders para não reiniciar o intervalo do slideshow.
  const nextSlide = useCallback(() => dispatch({ type: "nextSlide" }), [dispatch]);
  const history = persisted.history[persisted.map] ?? [];

  if (ui.screen === "home") {
    return <HomeScreen lastMap={persisted.map} slideIdx={ui.slideIdx} onNextSlide={nextSlide} onOpen={(map) => dispatch({ type: "openApp", map })} />;
  }

  return (
    <>
    <AppScreen
      map={persisted.map}
      history={history}
      ui={ui}
      onHome={() => dispatch({ type: "goHome" })}
      onSelectMap={(map) => dispatch({ type: "selectMap", map })}
      onTab={(tab) => dispatch({ type: "setTab", tab })}
      onFilter={(filter) => dispatch({ type: "setFilter", filter })}
      onSelectTactic={(index) => dispatch({ type: "selectTactic", index })}
      onMarkTarget={(target) => dispatch({ type: "setMarkTarget", target })}
      onMarkAction={(action) => dispatch({ type: "setMarkAction", action })}
      onMark={(id) => dispatch({ type: "mark", id })}
      onSave={() => {
        dispatch({ type: "saveRound" });
        showToast("Round salvo na leitura!");
      }}
      onUndo={() => {
        dispatch({ type: "undoRound" });
        if (history.length > 0) showToast("Último round removido.");
      }}
      onReset={() => {
        dispatch({ type: "resetHistory" });
        if (ui.armedReset) showToast("Histórico do mapa zerado.");
      }}
    />
    <Toast message={toast.message} visible={toast.visible} />
    </>
  );
}
