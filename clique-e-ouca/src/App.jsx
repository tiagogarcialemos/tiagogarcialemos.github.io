import { useState } from "react";
import { ITEMS } from "./data.js";
import { useSpeech } from "./useSpeech.js";
import Stage from "./components/Stage.jsx";
import Tile from "./components/Tile.jsx";

export default function App() {
  const [current, setCurrent] = useState(ITEMS[0]);
  const [showWord, setShowWord] = useState(true);
  const { speak, speaking, note } = useSpeech();

  const select = (item) => {
    setCurrent(item);
    speak(item);
  };

  return (
    <main>
      <h1>Clique e ouça</h1>
      <p className="sub">Toque em uma foto para ver o nome e ouvir quem é.</p>

      <Stage
        item={current}
        speaking={speaking}
        showWord={showWord}
        onReplay={() => speak(current)}
      />

      <div className="grid">
        {ITEMS.map((item) => (
          <Tile
            key={item.word}
            item={item}
            selected={current.word === item.word}
            showWord={showWord}
            onSelect={select}
          />
        ))}
      </div>

      <div className="bar">
        <button className="ctl" aria-pressed={showWord} onClick={() => setShowWord(!showWord)}>
          {showWord ? "Esconder nomes" : "Mostrar nomes"}
        </button>
      </div>

      <p className="note">{note}</p>
    </main>
  );
}
