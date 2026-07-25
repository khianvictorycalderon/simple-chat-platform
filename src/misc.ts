export const ENV = import.meta.env;

// Deterministic chat id for a 1:1 conversation between two users,
// regardless of which user "starts" it.
export function getChatId(uidA: string, uidB: string): string {
  return [uidA, uidB].sort().join("__");
}

// Full display name helper
export function fullName(user: { firstName: string; lastName: string }): string {
  return `${user.firstName} ${user.lastName}`.trim();
}

// Initials for avatars
export function initials(user: { firstName: string; lastName: string }): string {
  const a = user.firstName?.charAt(0) || "";
  const b = user.lastName?.charAt(0) || "";
  return `${a}${b}`.toUpperCase() || "?";
}
