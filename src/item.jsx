export default function ShoppingItem({ vare, onToggle, onUpdateAntall }) {

  function handleAntallChange(e) {
    const verdi = Number(e.target.value);

    if (verdi > 0) {
      onUpdateAntall(vare.id, verdi);
    }
  }

  return (
    <li>
      <label>
        <input
          type="checkbox"
          checked={vare.kjopt}
          onChange={() => onToggle(vare.id)}
        />
        {vare.navn}
      </label>

      <input
        type="number"
        value={vare.antall}
        onChange={handleAntallChange}
        min="1"
      />
    </li>
  );
}
