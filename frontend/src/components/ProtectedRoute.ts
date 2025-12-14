import { getAuthState } from "../context/AuthContext";

export function ProtectedRoute(
  renderAuthorized: () => HTMLElement,
  onUnauthorized: () => void,
): HTMLElement {
  const auth = getAuthState();
  if (auth.isAuthenticated) {
    return renderAuthorized();
  }
  onUnauthorized();
  return document.createElement("div");
}

