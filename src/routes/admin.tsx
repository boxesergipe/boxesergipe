import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { SiteLayout } from "@/components/SiteLayout";
import { isAdmin, login } from "@/lib/auth";

export const Route = createFileRoute("/admin")({
  component: AdminPage,
});

function AdminPage() {
  const router = useRouter();
  const [pw, setPw] = useState("");
  const [err, setErr] = useState("");
  const [already, setAlready] = useState(false);

  useEffect(() => setAlready(isAdmin()), []);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (login(pw)) router.navigate({ to: "/ranking" });
    else setErr("Senha incorreta.");
  }

  return (
    <SiteLayout>
      <div className="max-w-md mx-auto px-4 py-20">
        <div className="border rounded-lg p-8 bg-card">
          <h1 className="text-2xl font-black text-brand mb-2">Acesso administrativo</h1>
          <p className="text-sm text-muted-foreground mb-6">
            {already ? "Você já está autenticado." : "Informe a senha de administrador."}
          </p>
          {!already && (
            <form onSubmit={submit} className="space-y-4">
              <input
                type="password"
                value={pw}
                onChange={(e) => setPw(e.target.value)}
                placeholder="Senha"
                className="w-full px-3 py-2 rounded border bg-background"
                autoFocus
              />
              {err && <div className="text-sm text-destructive">{err}</div>}
              <button className="w-full py-2 rounded bg-brand text-brand-foreground font-semibold hover:opacity-90">
                Entrar
              </button>
              <p className="text-xs text-muted-foreground">
                Senha padrão definida em <code>src/lib/auth.ts</code>.
              </p>
            </form>
          )}
        </div>
      </div>
    </SiteLayout>
  );
}
