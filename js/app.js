import { DEFAULT_STATE, PALETTES, FONTS, normalizeState } from "./state.js";
import { loadState, saveState, resetState, getStorageStatus } from "./storage.js";

let state;
let toastTimer;
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

function notify(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3200);
}
function update(patch, message = "") {
  state = normalizeState({ ...state, ...patch });
  const saved = saveState(state);
  render();
  if (!saved && message) notify("Изменения применены, но не сохранены: localStorage недоступен.");
}
function setValue(id, value) { const el = document.getElementById(id); if (el) el.value = value; }

function render() {
  document.body.dataset.palette = state.paletteId;
  document.body.dataset.font = state.fontId;
  document.documentElement.style.setProperty("--font", `'${FONTS[state.fontId].name}', sans-serif`);
  $$("[data-bind=name]").forEach(el => el.textContent = state.name || "Название бренда");
  $$("[data-bind=slogan]").forEach(el => el.textContent = state.slogan || "Добавьте слоган");
  $("#brandName").value = state.name;
  $("#brandSlogan").value = state.slogan;
  $("#audience").value = state.audience;
  $("#goal").value = state.goal;
  $("#character").value = state.character;
  $("#fontChoice").value = state.fontId;
  $("#previewText").value = state.previewText;
  $("#fontSize").value = state.fontSize;
  $("#fontWeight").value = state.fontWeight;
  $("#fontSizeOutput").textContent = `${state.fontSize} px`;
  $("#fontWeightOutput").textContent = state.fontWeight;
  $("#typeSample").textContent = state.previewText;
  $("#typeSample").style.fontSize = `${state.fontSize}px`;
  $("#typeSample").style.fontWeight = state.fontWeight;
  $("#typeSample").style.fontFamily = `'${FONTS[state.fontId].name}', sans-serif`;
  $("#typeSpecimen").style.fontFamily = `'${FONTS[state.fontId].name}', sans-serif`;
  $$(".palette-card").forEach(card => card.setAttribute("aria-pressed", String(card.dataset.palette === state.paletteId)));
  $$(".segmented button").forEach(btn => btn.classList.toggle("active", btn.dataset.layout === state.layoutId));
  $("#mockups").classList.toggle("layout-bold", state.layoutId === "bold");
  const p = PALETTES[state.paletteId];
  $("#colorDemo").style.background = p.bg;
  $("#colorDemo").style.color = p.text;
  $("#colorDemo").style.setProperty("--accent", p.accent);
  $("#colorDemo .demo-button").style.background = p.accent;
  $("#colorDemo .demo-button").style.color = p.bg;
  $("#colorValues").innerHTML = [
    ["Фон",p.bg],["Текст",p.text],["Акцент",p.accent],["Дополнительный",p.extra]
  ].map(([label,color]) => `<div class="color-chip"><i style="background:${color}"></i><span>${label}<br>${color}</span></div>`).join("");
  $("#sumAudience").textContent = state.audience || "Не указано";
  $("#sumGoal").textContent = state.goal || "Не указано";
  $("#sumCharacter").textContent = state.character || "Не указано";
  $("#sumPalette").textContent = p.name;
  $("#summarySwatches").innerHTML = [p.bg,p.text,p.accent,p.extra].map(c => `<i style="background:${c}"></i>`).join("");
  $("#sumFont").textContent = FONTS[state.fontId].name;
  $("#sumSize").textContent = state.fontSize;
  $("#sumWeight").textContent = state.fontWeight;
  $("#sumLayout").textContent = state.layoutId === "classic" ? "Классика" : "Акцент";
  $("#briefError").textContent = "";
  const storage = getStorageStatus();
  $("#finalStatus").textContent = storage.available ? "Черновик автоматически сохраняется в этом браузере." : storage.message;
}

function bindInput(id, key) {
  const el = document.getElementById(id);
  el.addEventListener("input", () => update({ [key]: el.value }));
}
bindInput("brandName","name");
bindInput("brandSlogan","slogan");
bindInput("audience","audience");
bindInput("goal","goal");
bindInput("character","character");
bindInput("previewText","previewText");
$("#fontChoice").addEventListener("change", e => update({ fontId: e.target.value }));
$("#fontSize").addEventListener("input", e => update({ fontSize: Number(e.target.value) }));
$("#fontWeight").addEventListener("input", e => update({ fontWeight: Number(e.target.value) }));
$("#paletteChoices").addEventListener("click", e => {
  const button = e.target.closest("[data-palette]");
  if (button) update({ paletteId: button.dataset.palette });
});
$$("[data-layout]").forEach(button => button.addEventListener("click", () => update({ layoutId: button.dataset.layout })));

$("#resetBtn").addEventListener("click", () => {
  const result = resetState();
  state = result.state;
  render();
  notify(result.available ? "Демонстрационные настройки восстановлены." : result.message);
});
$("#printBtn").addEventListener("click", () => {
  const name = $("#brandName").value.trim();
  const slogan = $("#brandSlogan").value.trim();
  if (!name || !slogan) {
    $("#briefError").textContent = "Заполните название и слоган — они обязательны для итогового брендбука.";
    $("#brandName").focus();
    notify("Сначала заполните обязательные поля брифа.");
    return;
  }
  window.print();
});

const loaded = loadState();
state = loaded.state;
render();
if (!loaded.available) notify(loaded.message);
