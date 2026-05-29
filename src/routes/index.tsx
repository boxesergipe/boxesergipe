import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CBBoxe — Sistema" },
      { name: "description", content: "Sistema CBBoxe — Ranking e Portal da Transparência." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <SiteLayout>
      <div className="bg-brand text-brand-foreground">
        <div className="max-w-6xl mx-auto px-4 py-20 text-center">
          <h1 className="text-4xl md:text-6xl font-black uppercase">Sistema CBBoxe</h1>
          <p className="mt-4 opacity-80 max-w-xl mx-auto">
            Acesse o Ranking oficial e o Portal da Transparência.
          </p>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-4 py-12 grid md:grid-cols-2 gap-6">
        <Card to="/ranking" title="Ranking" desc="Rankings nacionais oficiais por categoria e ano." />
        <Card to="/portal-transparencia" title="Portal da Transparência" desc="Documentos oficiais, governança e compliance." />
      </div>
    </SiteLayout>
  );
}

function Card({ to, title, desc }: { to: string; title: string; desc: string }) {
  return (
    <Link to={to} className="block p-8 rounded-lg border bg-card hover:border-brand hover:shadow-lg transition">
      <h2 className="text-2xl font-black uppercase text-brand">{title}</h2>
      <p className="mt-2 text-muted-foreground">{desc}</p>
      <span className="mt-4 inline-block text-brand font-semibold">Acessar →</span>
    </Link>
  );
}
