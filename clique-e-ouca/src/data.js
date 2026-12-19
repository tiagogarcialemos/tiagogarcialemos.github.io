// Lista de cartões. Para adicionar uma pessoa, coloque a foto em public/images e inclua um objeto aqui.
//
// word   -> nome exibido e falado (obrigatório)
// src    -> caminho da foto, ex.: "/images/mae.jpg" (arquivo em public/images)
// img    -> (opcional) emoji, usado se não houver foto
// audio  -> (opcional) áudio gravado, ex.: "/audio/mae.mp3" (arquivo em public/audio)
//           Se existir, toca o arquivo; se não, o navegador fala o nome.
export const ITEMS = [
  { word: "Mãe", src: "/images/mae.jpg" },
  { word: "Pai", src: "/images/pai.jpg" },
  { word: "Tia Carine", src: "/images/tia-carine.jpg" },
  { word: "Tio Mateus", src: "/images/tio-mateus.jpg" },
];

// Configurações da voz sintetizada
export const VOICE = {
  lang: "pt-BR",
  rate: 0.8,  // 0.1 (lento) a 10 (rápido)
  pitch: 1.1, // 0 (grave) a 2 (agudo)
};
