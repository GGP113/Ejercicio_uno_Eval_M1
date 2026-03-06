import ComponenteDos from "../components/ComponenteDos";

import ComponenteTres from "../components/ComponenteTres";
import ComponenteUno from "../components/ComponenteUno";

import "../styles/MainView.css";

function MainView() {
  return (
   <main>
  <div className="Componente3">
    <ComponenteTres />
  </div>

  <div className="MainContainer">
    <ComponenteUno />

    <div className="Componente2">
      <ComponenteDos />
      <ComponenteDos />
    </div>
  </div>
</main>
  );
}

export default MainView;
