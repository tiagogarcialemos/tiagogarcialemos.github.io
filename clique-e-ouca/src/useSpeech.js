import { useCallback, useEffect, useRef, useState } from "react";
import { VOICE } from "./data.js";

const hasSynth = typeof window !== "undefined" && "speechSynthesis" in window;

function pickVoice() {
  if (!hasSynth) return null;
  const voices = window.speechSynthesis.getVoices();
  return (
    voices.find((v) => v.lang === VOICE.lang) ||
    voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("pt")) ||
    null
  );
}

// Hook que toca o áudio gravado (se houver) ou fala a palavra com a voz do navegador.
export function useSpeech() {
  const [speaking, setSpeaking] = useState(false);
  const [note, setNote] = useState("");
  const voiceRef = useRef(null);
  const audioRef = useRef(null);

  useEffect(() => {
    if (!hasSynth) return;
    const load = () => (voiceRef.current = pickVoice());
    load();
    window.speechSynthesis.addEventListener("voiceschanged", load);
    return () => window.speechSynthesis.removeEventListener("voiceschanged", load);
  }, []);

  const speak = useCallback((item) => {
    // para qualquer som anterior
    if (hasSynth) window.speechSynthesis.cancel();
    if (audioRef.current) audioRef.current.pause();

    // 1) áudio gravado
    if (item.audio) {
      const audio = new Audio(item.audio);
      audioRef.current = audio;
      audio.onplay = () => setSpeaking(true);
      audio.onended = () => setSpeaking(false);
      audio.onerror = () => setSpeaking(false);
      audio.play().catch(() => setSpeaking(false));
      setNote("");
      return;
    }

    // 2) voz sintetizada
    if (!hasSynth) {
      setNote("Este navegador não tem voz embutida.");
      return;
    }
    const u = new SpeechSynthesisUtterance(item.word);
    u.lang = VOICE.lang;
    u.rate = VOICE.rate;
    u.pitch = VOICE.pitch;
    if (voiceRef.current) u.voice = voiceRef.current;
    u.onstart = () => setSpeaking(true);
    u.onend = () => setSpeaking(false);
    u.onerror = () => setSpeaking(false);
    setNote(
      voiceRef.current
        ? ""
        : "Nenhuma voz em português encontrada; usando a voz padrão do aparelho."
    );
    window.speechSynthesis.speak(u);
  }, []);

  return { speak, speaking, note };
}
