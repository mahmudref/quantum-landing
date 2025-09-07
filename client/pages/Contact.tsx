import { useLang } from "@/i18n/LanguageProvider";

export default function Contact() {
  const { tr } = useLang();
  return (
    <section className="container py-12">
      <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4">{tr.contact.title}</h1>
      <p className="text-muted-foreground mb-10 max-w-2xl">{tr.contact.subtitle}</p>
      <form className="grid gap-4 max-w-2xl">
        <div className="grid md:grid-cols-2 gap-4">
          <input required placeholder={tr.contact.name} className="rounded-md border px-3 py-2 bg-background" />
          <input required type="email" placeholder={tr.contact.email} className="rounded-md border px-3 py-2 bg-background" />
        </div>
        <input placeholder={tr.contact.phone} className="rounded-md border px-3 py-2 bg-background" />
        <textarea required placeholder={tr.contact.message} className="rounded-md border px-3 py-2 h-40 bg-background" />
        <button className="rounded-md bg-primary text-primary-foreground px-5 py-2.5 w-max">{tr.contact.send}</button>
      </form>
    </section>
  );
}
