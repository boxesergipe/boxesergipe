import { jsxs, jsx } from "react/jsx-runtime";
import { useState, useRef, useEffect, useMemo } from "react";
import { i as isAdmin } from "./SiteLayout-dYjZygJq.js";
const keyFor = (cat) => `cb_docs_${cat}`;
function listDocs(cat) {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(keyFor(cat)) || "[]");
  } catch {
    return [];
  }
}
function saveDocs(cat, items) {
  localStorage.setItem(keyFor(cat), JSON.stringify(items));
  window.dispatchEvent(new Event("docs-change"));
}
function addDoc(cat, doc) {
  const items = listDocs(cat);
  items.unshift(doc);
  saveDocs(cat, items);
}
function deleteDoc(cat, id) {
  saveDocs(cat, listDocs(cat).filter((d) => d.id !== id));
}
function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
function downloadDoc(doc) {
  const a = document.createElement("a");
  a.href = doc.dataUrl;
  a.download = doc.fileName;
  document.body.appendChild(a);
  a.click();
  a.remove();
}
function DocsManager({ category, emptyText = "Nenhum documento disponível." }) {
  const [items, setItems] = useState([]);
  const [admin, setAdmin] = useState(false);
  const [year, setYear] = useState("Todos");
  const [title, setTitle] = useState("");
  const [tags, setTags] = useState("");
  const [busy, setBusy] = useState(false);
  const fileRef = useRef(null);
  const refresh = () => setItems(listDocs(category));
  useEffect(() => {
    refresh();
    const a = () => setAdmin(isAdmin());
    a();
    window.addEventListener("auth-change", a);
    window.addEventListener("docs-change", refresh);
    return () => {
      window.removeEventListener("auth-change", a);
      window.removeEventListener("docs-change", refresh);
    };
  }, [category]);
  const years = useMemo(() => {
    const ys = Array.from(new Set(items.map((i) => i.year))).sort((a, b) => b - a);
    return ["Todos", ...ys.map(String)];
  }, [items]);
  const filtered = useMemo(
    () => year === "Todos" ? items : items.filter((i) => String(i.year) === year),
    [items, year]
  );
  async function handleUpload(e) {
    e.preventDefault();
    const file = fileRef.current?.files?.[0];
    if (!file || !title.trim()) return;
    if (file.type !== "application/pdf") {
      alert("Envie apenas arquivos PDF.");
      return;
    }
    if (file.size > 4 * 1024 * 1024) {
      alert("Arquivo muito grande. Limite de 4MB (localStorage).");
      return;
    }
    setBusy(true);
    try {
      const dataUrl = await fileToDataUrl(file);
      const now = /* @__PURE__ */ new Date();
      const dd = String(now.getDate()).padStart(2, "0");
      const mm = String(now.getMonth() + 1).padStart(2, "0");
      addDoc(category, {
        id: crypto.randomUUID(),
        title: title.trim().toUpperCase(),
        date: `${dd}/${mm}/${now.getFullYear()}`,
        year: now.getFullYear(),
        tags: tags.trim(),
        fileName: file.name,
        dataUrl
      });
      setTitle("");
      setTags("");
      if (fileRef.current) fileRef.current.value = "";
    } finally {
      setBusy(false);
    }
  }
  return /* @__PURE__ */ jsxs("div", { className: "max-w-6xl mx-auto px-4 py-10", children: [
    admin && /* @__PURE__ */ jsxs(
      "form",
      {
        onSubmit: handleUpload,
        className: "mb-8 p-5 rounded-lg border bg-card grid gap-3 md:grid-cols-4",
        children: [
          /* @__PURE__ */ jsx("div", { className: "md:col-span-4 font-bold text-brand", children: "+ Importar PDF" }),
          /* @__PURE__ */ jsx(
            "input",
            {
              value: title,
              onChange: (e) => setTitle(e.target.value),
              placeholder: "Título do documento",
              className: "md:col-span-2 px-3 py-2 rounded border bg-background",
              required: true
            }
          ),
          /* @__PURE__ */ jsx(
            "input",
            {
              value: tags,
              onChange: (e) => setTags(e.target.value),
              placeholder: "Tags (opcional)",
              className: "px-3 py-2 rounded border bg-background"
            }
          ),
          /* @__PURE__ */ jsx(
            "input",
            {
              ref: fileRef,
              type: "file",
              accept: "application/pdf",
              className: "px-3 py-2 rounded border bg-background text-sm",
              required: true
            }
          ),
          /* @__PURE__ */ jsx("div", { className: "md:col-span-4", children: /* @__PURE__ */ jsx(
            "button",
            {
              disabled: busy,
              className: "px-4 py-2 rounded bg-brand text-brand-foreground font-semibold hover:opacity-90 disabled:opacity-50",
              children: busy ? "Enviando..." : "Adicionar documento"
            }
          ) })
        ]
      }
    ),
    /* @__PURE__ */ jsx("div", { className: "flex justify-end mb-4", children: /* @__PURE__ */ jsx(
      "select",
      {
        value: year,
        onChange: (e) => setYear(e.target.value),
        className: "px-4 py-2 rounded border bg-background min-w-40",
        children: years.map((y) => /* @__PURE__ */ jsx("option", { value: y, children: y }, y))
      }
    ) }),
    /* @__PURE__ */ jsxs("div", { className: "rounded-lg border overflow-hidden bg-card", children: [
      /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-12 gap-2 px-5 py-3 bg-secondary text-xs font-bold text-muted-foreground uppercase tracking-wider", children: [
        /* @__PURE__ */ jsx("div", { className: "col-span-6", children: "Título" }),
        /* @__PURE__ */ jsx("div", { className: "col-span-2", children: "Data" }),
        /* @__PURE__ */ jsx("div", { className: "col-span-2", children: "Tags" }),
        /* @__PURE__ */ jsx("div", { className: "col-span-2 text-right", children: "Download" })
      ] }),
      filtered.length === 0 ? /* @__PURE__ */ jsx("div", { className: "px-5 py-10 text-center text-muted-foreground", children: emptyText }) : filtered.map((d) => /* @__PURE__ */ jsxs(
        "div",
        {
          className: "grid grid-cols-12 gap-2 items-center px-5 py-4 border-t hover:bg-secondary/50",
          children: [
            /* @__PURE__ */ jsx("div", { className: "col-span-6 font-semibold text-brand", children: d.title }),
            /* @__PURE__ */ jsx("div", { className: "col-span-2 text-sm", children: d.date }),
            /* @__PURE__ */ jsx("div", { className: "col-span-2 text-sm text-muted-foreground", children: d.tags || "—" }),
            /* @__PURE__ */ jsxs("div", { className: "col-span-2 flex justify-end gap-2", children: [
              /* @__PURE__ */ jsx(
                "button",
                {
                  onClick: () => downloadDoc(d),
                  title: "Baixar",
                  className: "w-9 h-9 rounded-full bg-secondary hover:bg-brand hover:text-brand-foreground flex items-center justify-center transition",
                  children: "↓"
                }
              ),
              admin && /* @__PURE__ */ jsx(
                "button",
                {
                  onClick: () => {
                    if (confirm("Excluir documento?")) deleteDoc(category, d.id);
                  },
                  title: "Excluir",
                  className: "w-9 h-9 rounded-full bg-secondary hover:bg-destructive hover:text-destructive-foreground flex items-center justify-center transition",
                  children: "×"
                }
              )
            ] })
          ]
        },
        d.id
      ))
    ] })
  ] });
}
export {
  DocsManager as D
};
