import { useState } from "react";

export default function AddForm({ onAdd }) {

  const [navn, setNavn] = useState("");
  const [antall, setAntall] = useState("");
  const [feilmelding, setFeilmelding] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!navn && !antall) {
      setFeilmelding("Du Må Skrive Inn Både Navn Og Antall ❌");
      return;
    }

    if (!navn) {
      setFeilmelding("Du Må Skrive Inn Et Produkt ❌");
      return;
    }

    if (!antall) {
      setFeilmelding("Du Må Skrive Inn Et Antall ❌");
      return;
    }

    onAdd(navn, antall);

    setNavn("");
    setAntall("");
    setFeilmelding("");
  }

  return (
    <section>
      <form onSubmit={handleSubmit} id="test">
        <label>
          Vare:
          <input
            type="text"
            value={navn}
            onChange={e => setNavn(e.target.value)}
          />
        </label>

        <label>
          Antall:
          <input
            type="number"
            value={antall}
            onChange={e => setAntall(e.target.value)}
          />
        </label>

        <button type="submit">Legg til ✅</button>
      </form>

      {feilmelding && <p>{feilmelding}</p>}
    </section>
  );
}
