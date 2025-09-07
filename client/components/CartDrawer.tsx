import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { useCart } from "@/store/cart";
import { useLang } from "@/i18n/LanguageProvider";
import { openWhatsApp } from "@/lib/whatsapp";

const PHONE = "+00905377491798";

export default function CartDrawer() {
  const { items, remove, clear, open, setOpen } = useCart();
  const { lang } = useLang();

  const message = items
    .map((i) => `• ${i.name} x${i.qty}`)
    .join("%0A");
  const text = `${encodeURIComponent(lang === "ar" ? "طلب جديد" : "Yeni sipariş")}%0A${message}`;

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent side={lang === "ar" ? "left" : "right"} className="w-[min(92vw,420px)]">
        <SheetHeader>
          <SheetTitle>{lang === "ar" ? "سلة التسوق" : "Sepet"}</SheetTitle>
        </SheetHeader>
        <div className="mt-4 space-y-3">
          {items.length === 0 ? (
            <div className="text-sm text-muted-foreground">
              {lang === "ar" ? "السلة فارغة." : "Sepet boş."}
            </div>
          ) : (
            items.map((i) => (
              <div key={i.id} className="flex items-center gap-3 border rounded-md p-3">
                {i.image ? (
                  <img src={i.image} alt={i.name} className="h-12 w-12 object-cover rounded" />
                ) : (
                  <div className="h-12 w-12 bg-accent rounded" />
                )}
                <div className="flex-1">
                  <div className="font-medium text-sm">{i.name}</div>
                  <div className="text-xs text-muted-foreground">x{i.qty}</div>
                </div>
                <button onClick={() => remove(i.id)} className="text-xs underline opacity-70 hover:opacity-100">
                  {lang === "ar" ? "إزالة" : "Kaldır"}
                </button>
              </div>
            ))
          )}
        </div>
        <div className="mt-6 flex flex-col gap-2">
          <button
            onClick={() => openWhatsApp(PHONE, decodeURIComponent(text))}
            className="rounded-md bg-green-500 text-white px-4 py-2"
          >
            {lang === "ar" ? "إتمام الطلب عبر واتساب" : "WhatsApp ile sipariş"}
          </button>
          <button onClick={clear} className="rounded-md border px-4 py-2">
            {lang === "ar" ? "تفريغ السلة" : "Sepeti temizle"}
          </button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
