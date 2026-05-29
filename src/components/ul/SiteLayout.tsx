import { Link, useRouter } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { isAdmin, logout } from "@/lib/auth";

export function SiteLayout({ children }: { children: ReactNode }) {
  const [admin, setAdmin] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const sync = () => setAdmin(isAdmin());
    sync();
    window.addEventListener("auth-change", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("auth-change", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <div className="bg-brand text-brand-foreground text-xs">
        <div className="max-w-6xl mx-auto px-4 py-2 flex justify-between items-center">
          <span className="font-semibold tracking-wide">CONFEDERAÇÃO BRASILEIRA DE BOXE</span>
          <div className="flex items-center gap-3">
            {admin ? (
              <>
                <span className="hidden sm:inline">Modo administrador</span>
                <button
                  onClick={() => { logout(); router.navigate({ to: "/" }); }}
                  className="px-3 py-1 rounded bg-white/10 hover:bg-white/20"
                >
                  Sair
                </button>
              </>
            ) : (
              <Link to="/admin" className="px-3 py-1 rounded bg-white/10 hover:bg-white/20">
                Login Admin
              </Link>
            )}
          </div>
        </div>
      </div>

      <header className="border-b bg-background">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between gap-6">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-brand text-brand-foreground flex items-center justify-center font-black text-lg">CB</div>
            <div className="leading-tight">
              <div className="font-black text-brand text-lg">CBBOXE</div>
              <div className="text-[10px] text-muted-foreground tracking-wider">CONFEDERAÇÃO BRASILEIRA DE BOXE</div>
            </div>
          </Link>
          <nav className="flex items-center gap-1 text-sm font-semibold">
            <NavLink to="/">Início</NavLink>
            <NavLink to="/ranking">Ranking</NavLink>
            <NavLink to="/portal-transparencia">Transparência</NavLink>
          </nav>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="bg-brand text-brand-foreground mt-12">
        <div className="max-w-6xl mx-auto px-4 py-6 text-xs text-center opacity-80">
          © {new Date().getFullYear()} Confederação Brasileira de Boxe — Sistema interno
        </div>
      </footer>
    </div>
  );
}

function NavLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link
      to={to}
      className="px-3 py-2 rounded hover:bg-secondary text-brand"
      activeProps={{ className: "px-3 py-2 rounded bg-brand text-brand-foreground" }}
      activeOptions={{ exact: true }}
    >
      {children}
    </Link>
  );
}

export function PageHero({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="bg-brand text-brand-foreground">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <h1 className="text-4xl md:text-5xl font-black tracking-tight uppercase">{title}</h1>
        {subtitle && <p className="mt-2 opacity-80">{subtitle}</p>}
      </div>
    </div>
  );
}
