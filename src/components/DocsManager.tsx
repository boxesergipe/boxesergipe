import { useEffect, useMemo, useRef, useState } from "react";
import { addDoc, deleteDoc, downloadDoc, fileToDataUrl, listDocs, type DocItem } from "@/lib/docs";
import { isAdmin } from "@/lib/auth";

interface Props {
  category: string;
  emptyText?: string;
}

export function DocsManager({ category, emptyText = "Nenhum documento disponível." }: Props) {
  const [items, setItems] = useState<DocItem[]>([]);
  const [admin, setAdmin] = useState(false);
  const [year, setYear] = useState<string>("Todos");
  const [title, setTitle] = useState("");
  const [tags, setTags] = useState("");
  const [busy, setBusy] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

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
    () => (year === "Todos" ? items : items.filter((i) => String(i.year) === year)),
    [items, year],
  );

  async function handleUpload(e: React.FormEvent) {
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
      const now = new Date();
      const dd = String(now.getDate()).padStart(2, "0");
      const mm = String(now.getMonth() + 1).padStart(2, "0");
      addDoc(category, {
        id: crypto.randomUUID(),
        title: title.trim().toUpperCase(),
        date: `${dd}/${mm}/${now.getFullYear()}`,
        year: now.getFullYear(),
        tags: tags.trim(),
        fileName: file.name,
        dataUrl,
      });
      setTitle("");
      setTags("");
      if (fileRef.current) fileRef.current.value = "";
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      {admin && (
        <form
          onSubmit={handleUpload}
          className="mb-8 p-5 rounded-lg border bg-card grid gap-3 md:grid-cols-4"
        >
          <div className="md:col-span-4 font-bold text-brand">+ Importar PDF</div>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Título do documento"
            className="md:col-span-2 px-3 py-2 rounded border bg-background"
            required
          />
          <input
            value={tags}
            onChange={(e) => setTags(e.target.value)}
            placeholder="Tags (opcional)"
            className="px-3 py-2 rounded border bg-background"
          />
          <input
            ref={fileRef}
            type="file"
            accept="application/pdf"
            className="px-3 py-2 rounded border bg-background text-sm"
            required
          />
          <div className="md:col-span-4">
            <button
              disabled={busy}
              className="px-4 py-2 rounded bg-brand text-brand-foreground font-semibold hover:opacity-90 disabled:opacity-50"
            >
              {busy ? "Enviando..." : "Adicionar documento"}
            </button>
          </div>
        </form>
      )}

      <div className="flex justify-end mb-4">
        <select
          value={year}
          onChange={(e) => setYear(e.target.value)}
          className="px-4 py-2 rounded border bg-background min-w-40"
        >
          {years.map((y) => (
            <option key={y} value={y}>{y}</option>
          ))}
        </select>
      </div>

      <div className="rounded-lg border overflow-hidden bg-card">
        <div className="grid grid-cols-12 gap-2 px-5 py-3 bg-secondary text-xs font-bold text-muted-foreground uppercase tracking-wider">
          <div className="col-span-6">Título</div>
          <div className="col-span-2">Data</div>
          <div className="col-span-2">Tags</div>
          <div className="col-span-2 text-right">Download</div>
        </div>

        {filtered.length === 0 ? (
          <div className="px-5 py-10 text-center text-muted-foreground">{emptyText}</div>
        ) : (
          filtered.map((d) => (
            <div
              key={d.id}
              className="grid grid-cols-12 gap-2 items-center px-5 py-4 border-t hover:bg-secondary/50"
            >
              <div className="col-span-6 font-semibold text-brand">{d.title}</div>
              <div className="col-span-2 text-sm">{d.date}</div>
              <div className="col-span-2 text-sm text-muted-foreground">{d.tags || "—"}</div>
              <div className="col-span-2 flex justify-end gap-2">
                <button
                  onClick={() => downloadDoc(d)}
                  title="Baixar"
                  className="w-9 h-9 rounded-full bg-secondary hover:bg-brand hover:text-brand-foreground flex items-center justify-center transition"
                >
                  ↓
                </button>
                {admin && (
                  <button
                    onClick={() => { if (confirm("Excluir documento?")) deleteDoc(category, d.id); }}
                    title="Excluir"
                    className="w-9 h-9 rounded-full bg-secondary hover:bg-destructive hover:text-destructive-foreground flex items-center justify-center transition"
                  >
                    ×
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
