import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useLang } from "@/i18n/LanguageProvider";
import { ShoppingCart } from "lucide-react";
import { useCart } from "@/store/cart";

function CartButton() {
  const { count, setOpen } = useCart();
  return (
    <button onClick={() => setOpen(true)} className="relative h-10 w-10 grid place-items-center rounded-md border">
      <ShoppingCart className="h-5 w-5" />
      {count > 0 && (
        <span className="absolute -top-1 -end-1 h-5 min-w-5 rounded-full bg-primary text-primary-foreground text-[10px] grid place-items-center px-1">
          {count}
        </span>
      )}
    </button>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const { tr, setLang, lang } = useLang();

  const navItems = [
    { to: "/", label: tr.nav.home },
    { to: "/products", label: tr.nav.products },
    { to: "/contact", label: tr.nav.contact },
  ];

  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.hash]);

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex items-center justify-between py-3">
        <Link to="/" className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-md bg-primary text-primary-foreground grid place-items-center font-black text-lg">
            {tr.brand.initial}
          </div>
          <div className="leading-tight">
            <div className="font-extrabold text-xl tracking-tight">{tr.brand.name}</div>
            <div className="text-xs text-muted-foreground tracking-tight">{tr.brand.tagline}</div>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-2">
          {navItems.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                cn(
                  "px-3 py-2 rounded-md text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-accent",
                  isActive && "bg-accent text-foreground"
                )
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden md:flex items-center rounded-md border overflow-hidden">
            <button
              onClick={() => setLang("tr")}
              className={cn("px-2 py-1 text-xs", lang === "tr" && "bg-accent")}
              aria-pressed={lang === "tr"}
            >TR</button>
            <button
              onClick={() => setLang("ar")}
              className={cn("px-2 py-1 text-xs", lang === "ar" && "bg-accent")}
              aria-pressed={lang === "ar"}
            >AR</button>
          </div>
          <CartButton />
          <Button asChild className="hidden md:inline-flex" size="sm">
            <Link to="/contact">{tr.nav.quote}</Link>
          </Button>
          <button
            className="md:hidden inline-flex items-center justify-center h-10 w-10 rounded-md border"
            aria-label="Menu"
            onClick={() => setOpen((v) => !v)}
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t bg-background">
          <div className="container py-2 grid gap-1">
            <div className="flex items-center gap-2 px-3 py-2">
              <span className="text-xs text-muted-foreground">Dil/Lang:</span>
              <button onClick={() => setLang("tr")} className={cn("px-2 py-1 text-xs rounded", lang === "tr" && "bg-accent")}>TR</button>
              <button onClick={() => setLang("ar")} className={cn("px-2 py-1 text-xs rounded", lang === "ar" && "bg-accent")}>AR</button>
            </div>
            {navItems.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                className="px-3 py-2 rounded-md text-sm font-medium hover:bg-accent"
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
