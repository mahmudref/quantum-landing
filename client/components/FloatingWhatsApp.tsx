import { MessageCircle } from "lucide-react";
import { openWhatsApp } from "@/lib/whatsapp";
import { useLang } from "@/i18n/LanguageProvider";

const PHONE = "+00905377491798";

export default function FloatingWhatsApp() {
  const { tr } = useLang();
  return (
    <button
      onClick={() => openWhatsApp(PHONE, tr.hero.title)}
      className="fixed bottom-6 end-6 z-50 rounded-full bg-green-500 text-white shadow-lg h-14 w-14 grid place-items-center hover:bg-green-600"
      aria-label="WhatsApp"
    >
      <MessageCircle className="h-6 w-6" />
    </button>
  );
}
