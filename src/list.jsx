import ShoppingItem from "./item";

export default function ShoppingList({ varer, onToggle, onUpdateAntall }) {

  return (
    <section>
      <ul>
        {varer.map(vare => (
          <ShoppingItem
            key={vare.id}
            vare={vare}
            onToggle={onToggle}
            onUpdateAntall={onUpdateAntall}
          />
        ))}
      </ul>
    </section>
  );
}
