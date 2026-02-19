import { useState } from "react";
import AddForm from "./Add";
import ShoppingList from "./list";

export default function App() {

  const [varer, setVarer] = useState([
    { id: 1, navn: "Melk", antall: 2, kjopt: false },
    { id: 2, navn: "Brød", antall: 1, kjopt: true }
  ]);

  //Med hjelp fra Chatgpt, link er med https://chatgpt.com/share/6997434d-e5c8-8012-bdfd-cd96829eb433
  function leggTilVare(navn, antall) {
    const nyVare = {
      id: Date.now(),
      navn,
      antall: Number(antall),
      kjopt: false
    };

    setVarer(prev => [nyVare, ...prev]);
  }

  function toggleVare(id) {
    setVarer(prev =>
      prev.map(vare =>
        vare.id === id ? { ...vare, kjopt: !vare.kjopt } : vare
      )
    );
  }

  function oppdaterAntall(id, nyttAntall) {
    if (nyttAntall <= 0) return;

    setVarer(prev =>
      prev.map(vare =>
        vare.id === id ? { ...vare, antall: nyttAntall } : vare
      )
    );
  }

  return (
    <main>
      <h1>Handleliste 📝</h1>
      <AddForm onAdd={leggTilVare} />
      <ShoppingList
        varer={varer}
        onToggle={toggleVare}
        onUpdateAntall={oppdaterAntall}
      />
    </main>
  );
}
