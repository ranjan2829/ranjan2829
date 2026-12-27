/** Shared by the contact form and its API route. */
export const maxMessage = 5000;

export function messageProblem(message: string) {
  if (!message) return "Write a message first.";
  if (message.length > maxMessage) return `Keep it under ${maxMessage} characters.`;
  return "";
}

/** The first email address someone left in their message, so a reply can reach them. */
export const findEmail = (message: string) => message.match(/[\w.+-]{1,64}@[a-z\d-]{1,63}(?:\.[a-z\d-]{1,63}){1,4}/i)?.[0];
