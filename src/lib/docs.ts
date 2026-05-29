// Armazenamento simples de PDFs no localStorage (base64).
// Categorias: "ranking" | "transparencia"

export interface DocItem {
  id: string;
  title: string;
  date: string; // dd/mm/yyyy
  year: number;
  tags?: string;
  fileName: string;
  dataUrl: string; // base64 data URL
}

const keyFor = (cat: string) => `cb_docs_${cat}`;

export function listDocs(cat: string): DocItem[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(keyFor(cat)) || "[]");
  } catch {
    return [];
  }
}

export function saveDocs(cat: string, items: DocItem[]) {
  localStorage.setItem(keyFor(cat), JSON.stringify(items));
  window.dispatchEvent(new Event("docs-change"));
}

export function addDoc(cat: string, doc: DocItem) {
  const items = listDocs(cat);
  items.unshift(doc);
  saveDocs(cat, items);
}

export function deleteDoc(cat: string, id: string) {
  saveDocs(cat, listDocs(cat).filter((d) => d.id !== id));
}

export function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export function downloadDoc(doc: DocItem) {
  const a = document.createElement("a");
  a.href = doc.dataUrl;
  a.download = doc.fileName;
  document.body.appendChild(a);
  a.click();
  a.remove();
}
