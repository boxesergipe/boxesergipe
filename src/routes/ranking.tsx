import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHero } from "@/components/SiteLayout";
import { DocsManager } from "@/components/DocsManager";

export const Route = createFileRoute("/ranking")({
  head: () => ({
    meta: [
      { title: "Ranking — CBBoxe" },
      { name: "description", content: "Ranking oficial atualizado da Confederação Brasileira de Boxe." },
    ],
  }),
  component: RankingPage,
});

function RankingPage() {
  return (
    <SiteLayout>
      <PageHero title="Ranking" />
      <div className="max-w-6xl mx-auto px-4 pt-8">
        <p className="text-sm">
          Confira o <a className="text-brand underline font-semibold" href="#">regulamento</a> oficial atualizado.
        </p>
      </div>
      <DocsManager category="ranking" emptyText="Nenhum ranking publicado." />
    </SiteLayout>
  );
}
