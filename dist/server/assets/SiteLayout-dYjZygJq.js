import { jsxs, jsx, Fragment } from "react/jsx-runtime";
import { useRouter, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
const ADMIN_PASSWORD = "admin123";
const KEY = "cb_admin_auth";
function isAdmin() {
  if (typeof window === "undefined") return false;
  return localStorage.getItem(KEY) === "1";
}
function login(password) {
  if (password === ADMIN_PASSWORD) {
    localStorage.setItem(KEY, "1");
    window.dispatchEvent(new Event("auth-change"));
    return true;
  }
  return false;
}
function logout() {
  localStorage.removeItem(KEY);
  window.dispatchEvent(new Event("auth-change"));
}
function SiteLayout({ children }) {
  const [admin, setAdmin] = useState(false);
  const router = useRouter();
  useEffect(() => {
    const sync = () => setAdmin(isAdmin());
    sync();
    window.addEventListener("auth-change", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("auth-change", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen flex flex-col bg-background", children: [
    /* @__PURE__ */ jsx("div", { className: "bg-brand text-brand-foreground text-xs", children: /* @__PURE__ */ jsxs("div", { className: "max-w-6xl mx-auto px-4 py-2 flex justify-between items-center", children: [
      /* @__PURE__ */ jsx("span", { className: "font-semibold tracking-wide", children: "FEDERAÇÃO SERGIPANA DE BOXE" }),
      /* @__PURE__ */ jsx("div", { className: "flex items-center gap-3", children: admin ? /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsx("span", { className: "hidden sm:inline", children: "Modo administrador" }),
        /* @__PURE__ */ jsx(
          "button",
          {
            onClick: () => {
              logout();
              router.navigate({ to: "/" });
            },
            className: "px-3 py-1 rounded bg-white/10 hover:bg-white/20",
            children: "Sair"
          }
        )
      ] }) : /* @__PURE__ */ jsx(Link, { to: "/admin", className: "px-3 py-1 rounded bg-white/10 hover:bg-white/20", children: "Login Admin" }) })
    ] }) }),
    /* @__PURE__ */ jsx("header", { className: "border-b bg-background", children: /* @__PURE__ */ jsxs("div", { className: "max-w-6xl mx-auto px-4 py-4 flex items-center justify-between gap-6", children: [
      /* @__PURE__ */ jsxs(Link, { to: "/", className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsx("div", { className: "w-12 h-12 rounded-full bg-brand text-brand-foreground flex items-center justify-center font-black text-lg", children: "CB" }),
        /* @__PURE__ */ jsxs("div", { className: "leading-tight", children: [
          /* @__PURE__ */ jsx("div", { className: "font-black text-brand text-lg", children: "CBBOXE" }),
          /* @__PURE__ */ jsx("div", { className: "text-[10px] text-muted-foreground tracking-wider", children: "FEDERAÇÃO SERGIPANA DE BOXE" })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("nav", { className: "flex items-center gap-1 text-sm font-semibold", children: [
        /* @__PURE__ */ jsx(NavLink, { to: "/", children: "Início" }),
        /* @__PURE__ */ jsx(NavLink, { to: "/ranking", children: "Ranking" }),
        /* @__PURE__ */ jsx(NavLink, { to: "/portal-transparencia", children: "Transparência" })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx("main", { className: "flex-1", children }),
    /* @__PURE__ */ jsx("footer", { className: "bg-brand text-brand-foreground mt-12", children: /* @__PURE__ */ jsxs("div", { className: "max-w-6xl mx-auto px-4 py-6 text-xs text-center opacity-80", children: [
      "© ",
      (/* @__PURE__ */ new Date()).getFullYear(),
      " EDERAÇÃO SERGIPANA DE BOXE— Sistema interno"
    ] }) })
  ] });
}
function NavLink({ to, children }) {
  return /* @__PURE__ */ jsx(
    Link,
    {
      to,
      className: "px-3 py-2 rounded hover:bg-secondary text-brand",
      activeProps: { className: "px-3 py-2 rounded bg-brand text-brand-foreground" },
      activeOptions: { exact: true },
      children
    }
  );
}
function PageHero({ title, subtitle }) {
  return /* @__PURE__ */ jsx("div", { className: "bg-brand text-brand-foreground", children: /* @__PURE__ */ jsxs("div", { className: "max-w-6xl mx-auto px-4 py-12", children: [
    /* @__PURE__ */ jsx("h1", { className: "text-4xl md:text-5xl font-black tracking-tight uppercase", children: title }),
    subtitle && /* @__PURE__ */ jsx("p", { className: "mt-2 opacity-80", children: subtitle })
  ] }) });
}
export {
  PageHero as P,
  SiteLayout as S,
  isAdmin as i,
  login as l
};
