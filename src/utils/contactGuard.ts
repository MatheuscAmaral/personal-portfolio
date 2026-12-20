const STORAGE_KEY = "contact:history";
const DAY = 24 * 60 * 60 * 1000;

export const CONTACT_LIMITS = {
  cooldownMs: 60 * 1000,
  maxPerDay: 3,
  maxPerEmailPerDay: 2,
  minFillMs: 3000,
  messageMax: 1000,
};

interface ContactRecord {
  at: number;
  email: string;
  message: string;
}

export type ContactBlock =
  | { reason: "cooldown"; retryAt: number }
  | { reason: "daily"; retryAt: number }
  | { reason: "duplicate" }
  | { reason: "bot" };

const hash = (value: string) => {
  let h = 5381;
  for (const char of value.trim().toLowerCase().replace(/\s+/g, " ")) {
    h = (h * 33) ^ char.charCodeAt(0);
  }
  return (h >>> 0).toString(36);
};

const readHistory = (): ContactRecord[] => {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    if (!Array.isArray(parsed)) return [];
    const since = Date.now() - DAY;
    return parsed.filter((record: ContactRecord) => typeof record?.at === "number" && record.at > since);
  } catch {
    return [];
  }
};

export const getCooldownUntil = () => {
  const last = readHistory().at(-1);
  return last ? last.at + CONTACT_LIMITS.cooldownMs : 0;
};

export const checkContactLimit = (email: string, message: string): ContactBlock | null => {
  const history = readHistory();
  const now = Date.now();
  const last = history.at(-1);

  if (last && now - last.at < CONTACT_LIMITS.cooldownMs) {
    return { reason: "cooldown", retryAt: last.at + CONTACT_LIMITS.cooldownMs };
  }

  const emailHash = hash(email);
  const sameEmail = history.filter((record) => record.email === emailHash);
  if (history.length >= CONTACT_LIMITS.maxPerDay || sameEmail.length >= CONTACT_LIMITS.maxPerEmailPerDay) {
    const oldest = (sameEmail.length >= CONTACT_LIMITS.maxPerEmailPerDay ? sameEmail : history)[0];
    return { reason: "daily", retryAt: oldest.at + DAY };
  }

  if (history.some((record) => record.message === hash(message))) {
    return { reason: "duplicate" };
  }

  return null;
};

export const recordContact = (email: string, message: string) => {
  const history = readHistory();
  history.push({ at: Date.now(), email: hash(email), message: hash(message) });
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
  } catch {
    // storage full or disabled: limits fall back to the in-memory cooldown
  }
};
