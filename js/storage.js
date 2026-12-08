import { STORAGE_KEY, DEFAULT_STATE, normalizeState } from "./state.js";

let storageAvailable = true;
let storageMessage = "";

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { state: normalizeState(DEFAULT_STATE), available: true, message: "" };
    return { state: normalizeState(JSON.parse(raw)), available: true, message: "" };
  } catch (error) {
    storageAvailable = false;
    storageMessage = "Не удалось прочитать черновик. Работа продолжится без сохранения.";
    return { state: normalizeState(DEFAULT_STATE), available: false, message: storageMessage };
  }
}

export function saveState(state) {
  if (!storageAvailable) return false;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch (error) {
    storageAvailable = false;
    storageMessage = "Хранилище недоступно: изменения действуют до закрытия страницы, но не сохраняются.";
    return false;
  }
}

export function resetState() {
  try {
    localStorage.removeItem(STORAGE_KEY);
    storageAvailable = true;
    storageMessage = "";
  } catch (error) {
    storageAvailable = false;
    storageMessage = "Не удалось очистить хранилище. Демонстрационные данные восстановлены только на странице.";
  }
  return { state: normalizeState(DEFAULT_STATE), available: storageAvailable, message: storageMessage };
}

export function getStorageStatus() {
  return { available: storageAvailable, message: storageMessage };
}
