import Picture from "./Picture.jsx";

// Cartão clicável de cada figura.
export default function Tile({ item, selected, showWord, onSelect }) {
  return (
    <button
      className="tile"
      aria-pressed={selected}
      aria-label={item.word}
      onClick={() => onSelect(item)}
    >
      <Picture item={item} className="e" />
      <span className="l">{showWord ? item.word : "?"}</span>
    </button>
  );
}
