// Rules shared by the welcome form and the API.
// The visitor's chosen character, which is also their title.
export const characters = ["Trailblazer", "Visionary"] as const;

export const isName = (value: string) => /^\p{L}[\p{L}\p{M} .'-]{1,29}$/u.test(value.trim());

export function isContact(value: string) {
  const text = value.trim();
  const email = text.length <= 100 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(text);
  return email || /^\+?\d{7,15}$/.test(text.replace(/[\s()-]/g, ""));
}

export const greeting = (name: string, title: string | null | undefined) =>
  `Hello, ${characters.find((c) => c === title) ?? "Super"} ${name}!`;
