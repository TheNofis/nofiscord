import "./style.css";
import { createChatPage } from "./pages/ChatPage";
import { createLoginPage } from "./pages/LoginPage";
import { createRegisterPage } from "./pages/RegisterPage";
import { getAuthState } from "./context/AuthContext";
import { ProtectedRoute } from "./components/ProtectedRoute";

type RouteHandler = () => HTMLElement;

const routes: Record<string, RouteHandler> = {
  "/login": () => createLoginPage(navigate),
  "/register": () => createRegisterPage(navigate),
  "/": () =>
    ProtectedRoute(
      () => createChatPage(navigate),
      () => navigate("/login"),
    ),
};

const app = document.getElementById("app")!;

function navigate(path: string) {
  if (window.location.hash !== `#${path}`) {
    window.location.hash = path;
  }
  render();
}

function getCurrentPath() {
  const hash = window.location.hash.replace("#", "");
  return hash || "/";
}

function render() {
  const path = getCurrentPath();
  const auth = getAuthState();

  if (!auth.isAuthenticated && path === "/") {
    window.location.hash = "/login";
    return;
  }
  if (auth.isAuthenticated && (path === "/login" || path === "/register")) {
    window.location.hash = "/";
    return;
  }

  const route = routes[path] ?? routes["/login"];
  app.innerHTML = "";
  app.appendChild(route());
}

window.addEventListener("hashchange", render);
window.addEventListener("DOMContentLoaded", () => {
  getAuthState().checkAuth();
  render();
});
