import { jsxs, jsx } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import { S as SiteLayout } from "./SiteLayout-dYjZygJq.js";
import "react";
function Index() {
  return /* @__PURE__ */ jsxs(SiteLayout, { children: [
    /* @__PURE__ */ jsx("div", { className: "bg-brand text-brand-foreground", children: /* @__PURE__ */ jsxs("div", { className: "max-w-6xl mx-auto px-4 py-20 text-center", children: [
      /* @__PURE__ */ jsx("h1", { className: "text-4xl md:text-6xl font-black uppercase", children: "Sistema CBBoxe" }),
      /* @__PURE__ */ jsx("p", { className: "mt-4 opacity-80 max-w-xl mx-auto", children: "Acesse o Ranking oficial e o Portal da Transparência." })
    ] }) }),
    /* @__PURE__ */ jsxs("div", { className: "max-w-6xl mx-auto px-4 py-12 grid md:grid-cols-2 gap-6", children: [
      /* @__PURE__ */ jsx(Card, { to: "/ranking", title: "Ranking", desc: "Rankings nacionais oficiais por categoria e ano." }),
      /* @__PURE__ */ jsx(Card, { to: "/portal-transparencia", title: "Portal da Transparência", desc: "Documentos oficiais, governança e compliance." })
    ] })
  ] });
}
function Card({
  to,
  title,
  desc
}) {
  return /* @__PURE__ */ jsxs(Link, { to, className: "block p-8 rounded-lg border bg-card hover:border-brand hover:shadow-lg transition", children: [
    /* @__PURE__ */ jsx("h2", { className: "text-2xl font-black uppercase text-brand", children: title }),
    /* @__PURE__ */ jsx("p", { className: "mt-2 text-muted-foreground", children: desc }),
    /* @__PURE__ */ jsx("span", { className: "mt-4 inline-block text-brand font-semibold", children: "Acessar →" })
  ] });
}
export {
  Index as component
};
