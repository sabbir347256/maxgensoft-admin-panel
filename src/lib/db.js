import { seed } from "./seed";

const globalStore = globalThis;

if (!globalStore.__maxgensoftDb) {
  globalStore.__maxgensoftDb = JSON.parse(JSON.stringify(seed));
}

export const db = globalStore.__maxgensoftDb;

const newestFirst = ["messages", "subscribers"];

const newId = () => `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;

export function createItem(resource, data) {
  const item = { ...data, id: newId(), createdAt: new Date().toISOString() };
  if (resource === "messages" && !item.status) item.status = "new";
  if (newestFirst.includes(resource)) db[resource].unshift(item);
  else db[resource].push(item);
  return item;
}

export function updateItem(resource, id, data) {
  const index = db[resource].findIndex((item) => item.id === id);
  if (index === -1) return null;
  db[resource][index] = { ...db[resource][index], ...data, id };
  return db[resource][index];
}

export function deleteItem(resource, id) {
  const index = db[resource].findIndex((item) => item.id === id);
  if (index === -1) return false;
  db[resource].splice(index, 1);
  return true;
}
