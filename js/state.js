export const STORAGE_KEY = "brandbook-draft";

export const PALETTES = {
  forest: { name: "Лесная ночь", bg: "#101b1a", text: "#f4f1e8", accent: "#d9f36a", extra: "#526b58" },
  sunset: { name: "Тёплый закат", bg: "#332c36", text: "#fff0d6", accent: "#ef9c72", extra: "#a95043" },
  starlight: { name: "Звёздный свет", bg: "#111b38", text: "#f5f4ed", accent: "#91c9ef", extra: "#625d9c" }
};

export const FONTS = {
  manrope: { name: "Manrope", label: "Manrope — современный и дружелюбный" },
  oswald: { name: "Oswald", label: "Oswald — выразительный и кинематографичный" }
};

export const DEFAULT_STATE = Object.freeze({
  name: "ТИШЕ",
  slogan: "Твой вечер. Твой фильм. Твоя природа.",
  audience: "Молодые взрослые, пары, друзья и семьи 20–40 лет, которым нравятся кино, путешествия и отдых на природе.",
  goal: "Создать комфортное пространство для просмотра фильмов под открытым небом, объединить впечатления от кино и отдыха на природе.",
  character: "Атмосферный · свободный · заботливый",
  paletteId: "forest",
  fontId: "manrope",
  fontSize: 42,
  fontWeight: 700,
  layoutId: "classic",
  previewText: "Ночь создана для историй."
});

export function normalizeState(candidate = {}) {
  const s = { ...DEFAULT_STATE, ...(candidate && typeof candidate === "object" ? candidate : {}) };
  s.name = String(s.name).slice(0, 32);
  s.slogan = String(s.slogan).slice(0, 70);
  s.audience = String(s.audience).slice(0, 500);
  s.goal = String(s.goal).slice(0, 500);
  s.character = String(s.character).slice(0, 90);
  s.previewText = String(s.previewText).slice(0, 160);
  if (!PALETTES[s.paletteId]) s.paletteId = DEFAULT_STATE.paletteId;
  if (!FONTS[s.fontId]) s.fontId = DEFAULT_STATE.fontId;
  if (!["classic", "bold"].includes(s.layoutId)) s.layoutId = DEFAULT_STATE.layoutId;
  s.fontSize = Math.min(64, Math.max(24, Number(s.fontSize) || DEFAULT_STATE.fontSize));
  s.fontWeight = [400,500,600,700,800].includes(Number(s.fontWeight)) ? Number(s.fontWeight) : DEFAULT_STATE.fontWeight;
  return s;
}
