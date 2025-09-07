import { Link } from "react-router-dom";
import { useLang } from "@/i18n/LanguageProvider";

export default function Footer() {
  const { tr } = useLang();
  return (
    <footer className="border-t mt-16 bg-background">
      <div className="container py-10 grid gap-8 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-3 mb-3">
            <div className="h-9 w-9 rounded-md bg-primary text-primary-foreground grid place-items-center font-black">{tr.brand.initial}</div>
            <div className="font-extrabold text-lg">{tr.brand.name}</div>
          </div>
          <p className="text-sm text-muted-foreground max-w-xs">
            {tr.brand.tagline}
          </p>
        </div>
        <div>
          <h4 className="font-semibold mb-3">{tr.footer.links}</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="hover:underline">{tr.nav.home}</Link></li>
                                    <li><Link to="/products" className="hover:underline">{tr.nav.products}</Link></li>
            <li><Link to="/contact" className="hover:underline">{tr.nav.contact}</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3">{tr.nav.contact}</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>{tr.footer.contact.phone}: 00905377491798</li>
            <li>{tr.footer.contact.email}: hello@lumin.co</li>
            <li>{tr.footer.contact.address}</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3">{tr.footer.newsletterTitle}</h4>
          <p className="text-sm text-muted-foreground mb-3">{tr.footer.newsletterDesc}</p>
          <form className="flex gap-2">
            <input type="email" required placeholder={tr.footer.emailPlaceholder} className="flex-1 rounded-md border px-3 py-2 bg-background" />
            <button className="rounded-md bg-primary text-primary-foreground px-4">{tr.footer.subscribe}</button>
          </form>
        </div>
      </div>
      <div className="border-t py-4 text-center text-xs text-muted-foreground">{tr.footer.rights(new Date().getFullYear())}</div>
    </footer>
  );}
