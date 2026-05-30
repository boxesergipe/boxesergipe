import { jsx, jsxs } from "react/jsx-runtime";
import { useRouter } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { i as isAdmin, S as SiteLayout, l as login } from "./SiteLayout-dYjZygJq.js";
function AdminPage() {
  const router = useRouter();
  const [pw, setPw] = useState("");
  const [err, setErr] = useState("");
  const [already, setAlready] = useState(false);
  useEffect(() => setAlready(isAdmin()), []);
  function submit(e) {
    e.preventDefault();
    if (login(pw)) router.navigate({
      to: "/ranking"
    });
    else setErr("Senha incorreta.");
  }
  return /* @__PURE__ */ jsx(SiteLayout, { children: /* @__PURE__ */ jsx("div", { className: "max-w-md mx-auto px-4 py-20", children: /* @__PURE__ */ jsxs("div", { className: "border rounded-lg p-8 bg-card", children: [
    /* @__PURE__ */ jsx("h1", { className: "text-2xl font-black text-brand mb-2", children: "Acesso administrativo" }),
    /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground mb-6", children: already ? "Você já está autenticado." : "Informe a senha de administrador." }),
    !already && /* @__PURE__ */ jsxs("form", { onSubmit: submit, className: "space-y-4", children: [
      /* @__PURE__ */ jsx("input", { type: "password", value: pw, onChange: (e) => setPw(e.target.value), placeholder: "Senha", className: "w-full px-3 py-2 rounded border bg-background", autoFocus: true }),
      err && /* @__PURE__ */ jsx("div", { className: "text-sm text-destructive", children: err }),
      /* @__PURE__ */ jsx("button", { className: "w-full py-2 rounded bg-brand text-brand-foreground font-semibold hover:opacity-90", children: "Entrar" }),
      /* @__PURE__ */ jsxs("p", { className: "text-xs text-muted-foreground", children: [
        "Senha padrão definida em ",
        /* @__PURE__ */ jsx("code", { children: "src/lib/auth.ts" }),
        "."
      ] })
    ] })
  ] }) }) });
}
export {
  AdminPage as component
};
