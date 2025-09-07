import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { useLang } from "@/i18n/LanguageProvider";

const NotFound = () => {
  const location = useLocation();
  const { tr } = useLang();

  useEffect(() => {
    console.error("404:", location.pathname);
  }, [location.pathname]);

  return (
    <section className="container py-24 text-center">
      <h1 className="text-6xl font-extrabold tracking-tight mb-4">{tr.notFound.title}</h1>
      <p className="text-lg text-muted-foreground mb-6">{tr.notFound.subtitle}</p>
      <Link to="/" className="inline-flex items-center rounded-md bg-primary text-primary-foreground px-4 py-2">{tr.notFound.backHome}</Link>
    </section>
  );
};

export default NotFound;
