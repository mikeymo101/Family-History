export const AUTH_COOKIE = "family_auth";

/** The cookie holds a hash, not the password, so a leaked cookie never reveals what family members typed. */
export async function tokenFor(password: string): Promise<string> {
  const bytes = new TextEncoder().encode(`family-site:${password}`);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
}
