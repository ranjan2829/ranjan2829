/** The Cloudflare Worker in worker/contact.js, which applies the same limits. */
export const contactUrl = "https://contact.heyranjan.com";
export const maxMessage = 5000;

export function messageProblem(message: string) {
  if (!message) return "Write a message first.";
  if (message.length > maxMessage) return `Keep it under ${maxMessage} characters.`;
  return "";
}
