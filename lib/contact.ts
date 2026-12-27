/** Limits shared by the contact form and the API route that receives it. */
export const contactLimits = { name: 100, email: 200, message: 5000 } as const;

export type ContactInput = { name: string; email: string; message: string };
export type ContactErrors = Partial<Record<keyof ContactInput, string>>;

const EMAIL = /^[^\s@<>(),;:"]+@[^\s@<>(),;:"]+\.[^\s@<>(),;:"]{2,}$/;

/** Returns one message per invalid field, or an empty object when the input is fine. */
export function validateContact({ name, email, message }: ContactInput): ContactErrors {
  const errors: ContactErrors = {};
  if (!name) errors.name = "Enter your name.";
  else if (name.length > contactLimits.name) errors.name = `Keep your name under ${contactLimits.name} characters.`;
  if (!email) errors.email = "Enter your email so I can reply.";
  else if (email.length > contactLimits.email || !EMAIL.test(email)) errors.email = "Check your email address, like name@company.com.";
  if (!message) errors.message = "Write a message.";
  else if (message.length > contactLimits.message) errors.message = `Keep your message under ${contactLimits.message.toLocaleString("en-US")} characters.`;
  return errors;
}
