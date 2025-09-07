import { useLang } from "@/i18n/LanguageProvider";

export default function Products() {
  const { tr } = useLang();
  const items = tr === ({} as any) ? [] : [
    tr.collections.categories.woodVeneers,
    tr.collections.categories.marbles,
    tr.collections.categories.solidColors,
  ];
  return (
    <section className="container py-12">
      <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4">{tr.products.title}</h1>
      <p className="text-muted-foreground mb-10 max-w-2xl">{tr.products.subtitle}</p>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((name, i) => (
          <div key={i} className="rounded-xl border overflow-hidden bg-card">
            <div className="h-40 bg-cover bg-center" style={{backgroundImage:`url(https://images.unsplash.com/photo-1523419409543-a5e549c1e855?q=80&w=1200&auto=format&fit=crop)`}} />
            <div className="p-4">
              <div className="font-semibold">{name}</div>
              <div className="text-xs text-muted-foreground mt-1">Lamin paneller • Melamine boards</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
