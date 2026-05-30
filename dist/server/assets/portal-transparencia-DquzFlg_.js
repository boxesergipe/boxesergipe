import { jsxs, jsx } from "react/jsx-runtime";
import { S as SiteLayout } from "./SiteLayout-dYjZygJq.js";
import { D as DocsManager } from "./DocsManager-Dvys-avn.js";
import "@tanstack/react-router";
import "react";
function TransparenciaPage() {
  return /* @__PURE__ */ jsxs(SiteLayout, { children: [
    /* @__PURE__ */ jsx("div", { style: {
      background: "oklch(0.78 0.22 140)"
    }, className: "text-brand", children: /* @__PURE__ */ jsx("div", { className: "max-w-6xl mx-auto px-4 py-14", children: /* @__PURE__ */ jsxs("h1", { className: "text-4xl md:text-5xl font-black uppercase leading-tight", children: [
      "Portal da",
      /* @__PURE__ */ jsx("br", {}),
      "Transparência"
    ] }) }) }),
    /* @__PURE__ */ jsxs("div", { className: "max-w-6xl mx-auto px-4 pt-8", children: [
      /* @__PURE__ */ jsx("h2", { className: "text-xl font-black uppercase text-brand mb-2", children: "Últimas atualizações" }),
      /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground", children: "Documentos oficiais, governança e compliance." })
    ] }),
    /* @__PURE__ */ jsx(DocsManager, { category: "transparencia", emptyText: "Nenhum documento publicado." })
  ] });
}
export {
  TransparenciaPage as component
};
