import Picture from "./Picture.jsx";

// Área grande com a figura selecionada e a palavra escrita.
export default function Stage({ item, speaking, showWord, onReplay }) {
  return (
    <section className={"stage" + (speaking ? " speaking" : "")} aria-live="polite">
      <Picture item={item} className="big" />
      <div className={"word" + (showWord ? "" : " hidden")}>{item.word}</div>
      <button className="say" onClick={onReplay}>
        Ouvir de novo
      </button>
    </section>
  );
}
