// Alterna entre a tela inicial e o playbook conforme UiState.screen e liga as ações ao estado.
import { useBombCallState } from "./state/useBombCallState";
import HomeScreen from "./components/HomeScreen";
import AppScreen from "./components/AppScreen";

export default function App() {
  const [{ persisted, ui }, dispatch] = useBombCallState();

  if (ui.screen === "home") {
    return <HomeScreen lastMap={persisted.map} onOpen={(map) => dispatch({ type: "openApp", map })} />;
  }

  return (
    <AppScreen
      map={persisted.map}
      roundCount={(persisted.history[persisted.map] ?? []).length}
      ui={ui}
      onHome={() => dispatch({ type: "goHome" })}
      onSelectMap={(map) => dispatch({ type: "selectMap", map })}
      onTab={(tab) => dispatch({ type: "setTab", tab })}
      onFilter={(filter) => dispatch({ type: "setFilter", filter })}
      onSelectTactic={(index) => dispatch({ type: "selectTactic", index })}
    />
  );
}
