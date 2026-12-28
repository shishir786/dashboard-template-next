// shortcut: a plain browser cookie, anyone can set it; replace with your backend's HttpOnly session.
export const SESSION_COOKIE = "session";

export function startSession(remember: boolean) {
  const maxAge = remember ? "; max-age=2592000" : "";
  document.cookie = `${SESSION_COOKIE}=1; path=/; samesite=lax${maxAge}`;
}

export function endSession() {
  document.cookie = `${SESSION_COOKIE}=; path=/; max-age=0`;
}
