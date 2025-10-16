// src/api.js
const BASE_URL = 'https:// 68f0f9310b966ad50034ea93 .mockapi.io /compras';

export async function getItems() {
  const res = await fetch(BASE_URL);
  return await res.json();
}

export async function createItem(item) {
  const res = await fetch(BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(item),
  });
  return await res.json();
}

export async function updateItem(id, item) {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(item),
  });
  return await res.json();
}

export async function deleteItem(id) {
  await fetch(`${BASE_URL}/${id}`, { method: 'DELETE' });
}