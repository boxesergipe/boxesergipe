import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHero } from "@/components/SiteLayout";
import { DocsManager } from "@/components/DocsManager";

export const Route = createFileRoute("/portal-transparencia")({
  head: () => ({
    meta: [
      { title: "Portal da Transparência — CBBoxe" },
      { name: "description", content: "Portal da Transparência da Confederação Brasileira de Boxe." },
    ],
  }),
  component: TransparenciaPage,
});

function TransparenciaPage() {
  return (
    <SiteLayout>
      <div style={{ background: "oklch(0.78 0.22 140)" }} className="text-brand">
        <div className="max-w-6xl mx-auto px-4 py-14">
          <h1 className="text-4xl md:text-5xl font-black uppercase leading-tight">
            Portal da<br />Transparência
          </h1>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-4 pt-8">
        <h2 className="text-xl font-black uppercase text-brand mb-2">Últimas atualizações</h2>
        <p className="text-sm text-muted-foreground">Documentos oficiais, governança e compliance.</p>
      </div>
      <DocsManager category="transparencia" emptyText="Nenhum documento publicado." />
    </SiteLayout>
  );
}
