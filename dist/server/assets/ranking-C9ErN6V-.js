import { jsxs, jsx } from "react/jsx-runtime";
import { S as SiteLayout, P as PageHero } from "./SiteLayout-dYjZygJq.js";
import { D as DocsManager } from "./DocsManager-Dvys-avn.js";
import "@tanstack/react-router";
import "react";
function RankingPage() {
  return /* @__PURE__ */ jsxs(SiteLayout, { children: [
    /* @__PURE__ */ jsx(PageHero, { title: "Ranking" }),
    /* @__PURE__ */ jsx("div", { className: "max-w-6xl mx-auto px-4 pt-8", children: /* @__PURE__ */ jsxs("p", { className: "text-sm", children: [
      "Confira o ",
      /* @__PURE__ */ jsx("a", { className: "text-brand underline font-semibold", href: "#", children: "regulamento" }),
      " oficial atualizado."
    ] }) }),
    /* @__PURE__ */ jsx(DocsManager, { category: "ranking", emptyText: "Nenhum ranking publicado." })
  ] });
}
export {
  RankingPage as component
};
