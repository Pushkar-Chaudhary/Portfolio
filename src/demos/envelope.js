/*
 * The message format from Aafno Kura: one AES-256-GCM key per message,
 * wrapped with RSA-OAEP for each reader. Everything stays in this browser.
 */
const RSA = { name: "RSA-OAEP", modulusLength: 3072, publicExponent: new Uint8Array([1, 0, 1]), hash: "SHA-256" };

const toBase64 = (buffer) => btoa(String.fromCharCode(...new Uint8Array(buffer)));
const fromBase64 = (text) => Uint8Array.from(atob(text), (character) => character.charCodeAt(0));

export const createReader = () => crypto.subtle.generateKey(RSA, false, ["encrypt", "decrypt"]);

export async function seal(text, readers) {
  const key = await crypto.subtle.generateKey({ name: "AES-GCM", length: 256 }, true, ["encrypt"]);
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ciphertext = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, new TextEncoder().encode(text));
  const raw = await crypto.subtle.exportKey("raw", key);
  const wrapped = await Promise.all(Object.entries(readers).map(async ([name, { publicKey }]) =>
    [name, toBase64(await crypto.subtle.encrypt({ name: "RSA-OAEP" }, publicKey, raw))]));
  return { ciphertext: toBase64(ciphertext), iv: toBase64(iv), wrappedKeys: Object.fromEntries(wrapped) };
}

export async function open(message, wrappedKey, privateKey) {
  const raw = await crypto.subtle.decrypt({ name: "RSA-OAEP" }, privateKey, fromBase64(wrappedKey));
  const key = await crypto.subtle.importKey("raw", raw, "AES-GCM", false, ["decrypt"]);
  const plain = await crypto.subtle.decrypt({ name: "AES-GCM", iv: fromBase64(message.iv) }, key, fromBase64(message.ciphertext));
  return new TextDecoder().decode(plain);
}
