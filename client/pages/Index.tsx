import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useLang } from "@/i18n/LanguageProvider";
import { openWhatsApp } from "@/lib/whatsapp";
import { useCart } from "@/store/cart";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Shield, Truck, MessageCircle } from "lucide-react";

function CategoryBubble({ nameAr, nameTr, img }: { nameAr: string; nameTr: string; img: string }) {
  const { lang } = useLang();
  const name = lang === "ar" ? nameAr : nameTr;
  return (
    <div className="min-w-28 flex flex-col items-center gap-2 transition hover:-translate-y-0.5">
      <div className="h-20 w-20 rounded-full bg-[#cfeae3] grid place-items-center overflow-hidden ring-1 ring-black/5">
        <img src={img} alt={name} className="h-12 w-12 object-contain" />
      </div>
      <div className="text-xs text-center text-muted-foreground leading-tight">{name}</div>
    </div>
  );
}

function ProductCard({ id, nameAr, nameTr, img }: { id: string; nameAr: string; nameTr: string; img: string }) {
  const { lang } = useLang();
  const { add } = useCart();
  const name = lang === "ar" ? nameAr : nameTr;
  return (
    <div className="rounded-xl overflow-hidden border bg-card transition hover:shadow-md hover:-translate-y-0.5">
      <div className="aspect-[4/3] bg-center bg-cover" style={{ backgroundImage: `url(${img})` }} />
      <div className="p-4 flex items-center justify-between gap-3">
        <div className="font-semibold">{name}</div>
        <button onClick={() => add({ id, name, image: img })} className="text-sm rounded-md bg-primary text-primary-foreground px-3 py-1.5">
          {lang === "ar" ? "أضف للسلة" : "Sepete ekle"}
        </button>
      </div>
    </div>
  );
}

export default function Index() {
  const { tr, lang } = useLang();
  const { add } = useCart();
  const isAr = lang === "ar";
  const PHONE = "+00905377491798";

  const heroTiles = [
    {
      ar: "منظم أسلاك",
      tr: "Kablo düzenleyici",
      img: "https://images.unsplash.com/photo-1601935111741-a8da01f5b77e?q=80&w=1200&auto=format&fit=crop",
    },
    {
      ar: "منظمات قماشية",
      tr: "Kumaş düzenleyiciler",
      img: "https://images.unsplash.com/photo-1602992708529-c9fdb12905c9?q=80&w=1200&auto=format&fit=crop",
    },
    {
      ar: "عجلات ذاتية اللصق",
      tr: "Kendinden yapışkanlı tekerlekler",
      img: "https://images.unsplash.com/photo-1516387938699-a93567ec168e?q=80&w=1200&auto=format&fit=crop",
    },
  ];

  const categories = [
    { ar: "مستلزمات التغليف", tr: "Ambalaj malzemeleri", img: "https://images.unsplash.com/photo-1585386959984-a41552231605?q=80&w=400&auto=format&fit=crop" },
    { ar: "ورق التغليف", tr: "Sarma kağıdı", img: "https://images.unsplash.com/photo-1557683316-973673baf926?q=80&w=400&auto=format&fit=crop" },
    { ar: "الملصقات ولوازم الزين", tr: "Etiketler", img: "https://images.unsplash.com/photo-1607619056574-7b8ef3a8a021?q=80&w=400&auto=format&fit=crop" },
    { ar: "التوزيعات والهدايا", tr: "Dağıtım ve hediyeler", img: "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=400&auto=format&fit=crop" },
    { ar: "الأكياس", tr: "Poşetler", img: "https://images.unsplash.com/photo-1599551864207-3f3d1fd0d722?q=80&w=400&auto=format&fit=crop" },
    { ar: "علب الإزلاق", tr: "Kaydırmalı kutular", img: "https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=400&auto=format&fit=crop" },
    { ar: "مستلزمات القهوة", tr: "Kahve malzemeleri", img: "https://images.unsplash.com/photo-1521017432531-fbd92d1cf9d5?q=80&w=400&auto=format&fit=crop" },
    { ar: "أكواب ورقية", tr: "Karton bardaklar", img: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?q=80&w=400&auto=format&fit=crop" },
    { ar: "مستلزمات الشحن", tr: "Kargo malzemeleri", img: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?q=80&w=400&auto=format&fit=crop" },
    { ar: "علب", tr: "Kutular", img: "https://images.unsplash.com/photo-1561715276-a2d087060f1b?q=80&w=400&auto=format&fit=crop" },
  ];

  return (
    <>
      {/* Hero - pastel background with three highlight tiles */}
      <section className="relative overflow-hidden bg-[#fff2e5]">
        <div className="container py-14 md:py-20">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div className="md:order-2">
              <div className="grid sm:grid-cols-3 gap-4">
                {heroTiles.map((t, i) => (
                  <div key={i} className="rounded-2xl bg-white/80 border p-3 shadow-sm transition hover:shadow-md hover:-translate-y-0.5">
                    <div className="aspect-[4/3] rounded-xl overflow-hidden bg-muted">
                      <img src={t.img} alt={isAr ? t.ar : t.tr} className="h-full w-full object-cover" />
                    </div>
                    <div className="mt-3">
                      <div className="inline-flex rounded-full px-3 py-1 text-xs bg-[#e6e0ff] text-foreground">
                        {isAr ? t.ar : t.tr}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="md:order-1">
              <h1 className="text-4xl md:text-6xl font-extrabold leading-[1.1] tracking-tight">
                {isAr ? "ابتكارات تسهّل حياتك وترتّبها" : "Hayatınızı kolaylaştıran ve düzenleyen yenilikler"}
              </h1>
              <p className="mt-4 text-muted-foreground md:text-lg">
                {isAr
                  ? "كل ما تحتاجه لمشاريعك ومنزلك بلمسات عملية وجميلة."
                  : "Projeleriniz ve eviniz için pratik ve estetik dokunuşlar."}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button asChild size="lg">
                  <Link to="/products">{tr.hero.ctaBrowse}</Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link to="/contact">{tr.hero.ctaQuote}</Link>
                </Button>
                <Button size="lg" variant="secondary" onClick={() => openWhatsApp(PHONE, tr.hero.title)}>
                  {tr.hero.ctaWhatsApp}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories strip */}
      <section className="container py-10">
        <div className="text-center mb-6">
          <h3 className="text-xl font-extrabold">
            {isAr ? "جمّع احتياجاتك" : "Tüm ihtiyaçlarınızı bir araya getirin"}
          </h3>
          <p className="text-sm text-muted-foreground">
            {isAr ? "تحت سقف واحد" : "Tek çatı altında"}
          </p>
        </div>
        <div className="flex gap-6 overflow-x-auto py-2 [scrollbar-width:none] [-ms-overflow-style:none]"><div className="sr-only">scroll</div>
          {categories.map((c, i) => (
            <CategoryBubble key={i} nameAr={c.ar} nameTr={c.tr} img={c.img} />
          ))}
        </div>
      </section>

      {/* Exclusive products */}
      <section className="container py-12 md:py-16">
        <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight mb-6">
          {isAr ? "منتجات حصرية لمشاريع ذكية" : "Akıllı projeler için özel ürünler"}
        </h3>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { id: "coffee-bags", nameAr: "أكياس القهوة", nameTr: "Kahve torbaları", img: "https://images.unsplash.com/photo-1603027149228-9b4a9c2df1ad?q=80&w=1200&auto=format&fit=crop" },
            { id: "paper-box", nameAr: "علب الورق", nameTr: "Karton kutular", img: "https://images.unsplash.com/photo-1612198182425-3d77a8b8af8f?q=80&w=1200&auto=format&fit=crop" },
            { id: "cups", nameAr: "الأكواب", nameTr: "Bardaklar", img: "https://images.unsplash.com/photo-1589187155473-8fbe60b89a66?q=80&w=1200&auto=format&fit=crop" },
          ].map((p) => (
            <ProductCard key={p.id} id={p.id} nameAr={p.nameAr} nameTr={p.nameTr} img={p.img} />
          ))}
        </div>
      </section>

      {/* Big banner with text and image */}
      <section className="relative">
        <div className="absolute inset-0 -z-10 bg-[#f6efe6]" />
        <div className="container py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
          <div className="order-2 md:order-1">
            <h3 className="text-3xl md:text-5xl font-extrabold leading-tight text-foreground">
              {isAr ? "علب ورقية راقية تبرز نكهة منتجاتك" : "Ürünlerinizin lezzetini öne çıkaran şık kutular"}
            </h3>
            <p className="mt-4 text-muted-foreground max-w-xl">
              {isAr
                ? "اختيارات متعدّدة للأحجام والتشطيبات لتناسب جميع الاستخدامات."
                : "Tüm kullanımlara uygun farklı ebat ve kaplama seçenekleri."}
            </p>
            <div className="mt-6 flex gap-3">
              <Button asChild size="lg"><Link to="/contact">{tr.cta.btnQuote}</Link></Button>
              <Button asChild size="lg" variant="outline"><Link to="/products">{tr.cta.btnBrowse}</Link></Button>
              <Button size="lg" variant="secondary" onClick={() => openWhatsApp(PHONE, tr.cta.title)}>{tr.cta.btnWhatsApp}</Button>
            </div>
          </div>
          <div className="order-1 md:order-2">
            <div className="rounded-2xl overflow-hidden border shadow-sm bg-white">
              <img
                src="https://images.unsplash.com/photo-1612198182425-3d77a8b8af8f?q=80&w=1600&auto=format&fit=crop"
                alt={isAr ? "علبة كيك" : "Kutu görseli"}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Paper boxes carousel */}
      <section className="container py-12 md:py-16">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-2xl font-extrabold">{isAr ? "علب ورقية" : "Kağıt kutular"}</h3>
          <Button asChild variant="ghost" className="text-primary">
            <Link to="/products">{isAr ? "عرض الكل" : "Tümünü gör"}</Link>
          </Button>
        </div>
        <Carousel opts={{ align: "start" }}>
          <CarouselContent>
            {[
              { id: "pb-1", nameAr: "علبة حلوى مقسمة (3 أقسام) - 6 قطع", nameTr: "3 bölmeli tatlı kutusu - 6 parça", img: "https://images.unsplash.com/photo-1611174742875-04de91b57ca9?q=80&w=1200&auto=format&fit=crop", price: 36 },
              { id: "pb-2", nameAr: "علبة زرقاء فاخرة مقسمة (3 أقسام) - 6 قطع", nameTr: "Lacivert bölmeli kutu", img: "https://images.unsplash.com/photo-1599940852267-3b5a5e0be3a3?q=80&w=1200&auto=format&fit=crop", price: 36 },
              { id: "pb-3", nameAr: "علبة بيج مقسمة (6 أقسام)", nameTr: "Bej kutu 6 bölme", img: "https://images.unsplash.com/photo-1606813907291-76fb4e7a4f1a?q=80&w=1200&auto=format&fit=crop", price: 36 },
              { id: "pb-4", nameAr: "علبة ورقية مع أوراق", nameTr: "Yaprak desenli kutu", img: "https://images.unsplash.com/photo-1595511739265-9b55b1a0f30f?q=80&w=1200&auto=format&fit=crop", price: 39 },
            ].map((p) => (
              <CarouselItem key={p.id} className="basis-3/4 sm:basis-1/2 md:basis-1/3 lg:basis-1/4">
                <div className="rounded-xl overflow-hidden border bg-card h-full flex flex-col">
                  <div className="aspect-[4/3] bg-center bg-cover" style={{ backgroundImage: `url(${p.img})` }} />
                  <div className="p-3 flex-1 flex flex-col gap-2">
                    <div className="text-sm line-clamp-2">{isAr ? p.nameAr : p.nameTr}</div>
                    <div className="text-xs text-muted-foreground">{isAr ? `د.ت ${p.price}` : `${p.price}₺`}</div>
                    <div className="mt-auto">
                      <Button onClick={() => add({ id: p.id, name: isAr ? p.nameAr : p.nameTr, image: p.img })} className="w-full">
                        {isAr ? "أضف للسلة" : "Sepete ekle"}
                      </Button>
                    </div>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </section>

      {/* Coffee supplies carousel */}
      <section className="container py-12 md:py-16">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-2xl font-extrabold">{isAr ? "مستلزمات القهوة" : "Kahve malzemeleri"}</h3>
          <Button asChild variant="ghost" className="text-primary">
            <Link to="/products">{isAr ? "عرض الكل" : "Tümünü gör"}</Link>
          </Button>
        </div>
        <Carousel opts={{ align: "start" }}>
          <CarouselContent>
            {[
              { id: "cf-1", nameAr: "أكواب ورقية", nameTr: "Karton bardaklar", img: "https://images.unsplash.com/photo-1498804103079-a6351b050096?q=80&w=1200&auto=format&fit=crop" },
              { id: "cf-2", nameAr: "أغطية أكواب", nameTr: "Bardak kapakları", img: "https://images.unsplash.com/photo-1517705008128-361805f42e86?q=80&w=1200&auto=format&fit=crop" },
              { id: "cf-3", nameAr: "ملعقة تحريك", nameTr: "Karıştırıcı", img: "https://images.unsplash.com/photo-1520975940474-827d713eab9c?q=80&w=1200&auto=format&fit=crop" },
              { id: "cf-4", nameAr: "أكمام حماية", nameTr: "Bardak kolluğu", img: "https://images.unsplash.com/photo-1559466273-d95e72debaf1?q=80&w=1200&auto=format&fit=crop" },
            ].map((p) => (
              <CarouselItem key={p.id} className="basis-3/4 sm:basis-1/2 md:basis-1/3 lg:basis-1/4">
                <div className="rounded-xl overflow-hidden border bg-card h-full flex flex-col">
                  <div className="aspect-[4/3] bg-center bg-cover" style={{ backgroundImage: `url(${p.img})` }} />
                  <div className="p-3 flex-1 flex flex-col gap-2">
                    <div className="text-sm line-clamp-2">{isAr ? p.nameAr : p.nameTr}</div>
                    <div className="mt-auto">
                      <Button onClick={() => add({ id: p.id, name: isAr ? p.nameAr : p.nameTr, image: p.img })} className="w-full">
                        {isAr ? "أضف للسلة" : "Sepete ekle"}
                      </Button>
                    </div>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </section>

      {/* Benefits band */}
      <section className="border-y bg-accent/40">
        <div className="container py-8 grid gap-6 sm:grid-cols-3">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-primary/10 text-primary grid place-items-center"><Shield className="h-5 w-5"/></div>
            <div>
              <div className="font-semibold">{isAr ? "جودة مضمونة" : "Garantili kalite"}</div>
              <div className="text-xs text-muted-foreground">{isAr ? "مطابقة للمواصفات" : "Standartlara uygun"}</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-primary/10 text-primary grid place-items-center"><Truck className="h-5 w-5"/></div>
            <div>
              <div className="font-semibold">{isAr ? "توصيل سريع" : "Hızlı teslimat"}</div>
              <div className="text-xs text-muted-foreground">{isAr ? "شبكة لوجستية فعّالة" : "Etkili lojistik"}</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-green-500/10 text-green-600 grid place-items-center"><MessageCircle className="h-5 w-5"/></div>
            <div>
              <div className="font-semibold">WhatsApp</div>
              <button onClick={() => openWhatsApp(PHONE, isAr ? "مرحبًا" : "Merhaba")} className="text-xs underline text-muted-foreground">
                {isAr ? "تواصل فوري" : "Hemen iletişim"}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Promo banner 2 */}
      <section className="relative overflow-hidden">
        <div className="absolute -z-10 inset-0 bg-[#fff7ef]" />
        <div className="container py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
          <div className="md:order-2">
            <div className="rounded-2xl overflow-hidden border bg-white shadow-sm">
              <img src="https://images.unsplash.com/photo-1605478441790-ef4fc4b0eb62?q=80&w=1600&auto=format&fit=crop" alt={isAr ? "علبة هدايا" : "Hediye kutusu"} className="w-full h-full object-cover" />
            </div>
          </div>
          <div className="md:order-1">
            <h3 className="text-3xl md:text-5xl font-extrabold leading-tight">
              {isAr ? "تغليف أنيق للهدايا والتوزيعات" : "Hediye ve dağıtımlar için şık ambalaj"}
            </h3>
            <p className="mt-4 text-muted-foreground max-w-xl">
              {isAr ? "خيارات متعددة من العلب والأحجام والزينة لتواكب مناسباتك" : "Kutular, ebatlar ve süslemelerde geniş seçenek"}
            </p>
            <div className="mt-6 flex gap-3">
              <Button asChild size="lg"><Link to="/products">{isAr ? "تصفّح المنتجات" : "Ürünleri keşfet"}</Link></Button>
              <Button size="lg" variant="secondary" onClick={() => openWhatsApp(PHONE, isAr ? "طلب تغليف" : "Ambalaj talebi")}>{tr.cta.btnWhatsApp}</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Gifts & favors carousel */}
      <section className="container py-12 md:py-16">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-2xl font-extrabold">{isAr ? "التوزيعات والهدايا" : "Dağıtımlar ve hediyeler"}</h3>
          <Button asChild variant="ghost" className="text-primary"><Link to="/products">{isAr ? "عرض الكل" : "Tümünü gör"}</Link></Button>
        </div>
        <Carousel opts={{ align: "start" }}>
          <CarouselContent>
            {[
              { id: "gf-1", nameAr: "علبة مناسبة للهدايا", nameTr: "Hediye kutusu", img: "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1200&auto=format&fit=crop" },
              { id: "gf-2", nameAr: "أشرطة وزينة", nameTr: "Kurdele ve süs", img: "https://images.unsplash.com/photo-1518133910546-b6c2fb7d79e3?q=80&w=1200&auto=format&fit=crop" },
              { id: "gf-3", nameAr: "بطاقات معايدة", nameTr: "Kartlar", img: "https://images.unsplash.com/photo-1520971347561-6f67b1a3a02b?q=80&w=1200&auto=format&fit=crop" },
              { id: "gf-4", nameAr: "علب شفافة", nameTr: "Şeffaf kutular", img: "https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=1200&auto=format&fit=crop" },
            ].map((p) => (
              <CarouselItem key={p.id} className="basis-3/4 sm:basis-1/2 md:basis-1/3 lg:basis-1/4">
                <div className="rounded-xl overflow-hidden border bg-card h-full flex flex-col">
                  <div className="aspect-[4/3] bg-center bg-cover" style={{ backgroundImage: `url(${p.img})` }} />
                  <div className="p-3 flex-1 flex flex-col gap-2">
                    <div className="text-sm line-clamp-2">{isAr ? p.nameAr : p.nameTr}</div>
                    <div className="mt-auto">
                      <Button onClick={() => add({ id: p.id, name: isAr ? p.nameAr : p.nameTr, image: p.img })} className="w-full">{isAr ? "أضف للسل��" : "Sepete ekle"}</Button>
                  </div>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </section>

      {/* Shipping supplies carousel */}
      <section className="container py-12 md:py-20">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-2xl font-extrabold">{isAr ? "مستلزمات الشحن" : "Kargo malzemeleri"}</h3>
          <Button asChild variant="ghost" className="text-primary"><Link to="/products">{isAr ? "عرض الكل" : "Tümünü gör"}</Link></Button>
        </div>
        <Carousel opts={{ align: "start" }}>
          <CarouselContent>
            {[
              { id: "sh-1", nameAr: "كرتون شحن", nameTr: "Kargo kutusu", img: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?q=80&w=1200&auto=format&fit=crop" },
              { id: "sh-2", nameAr: "بابل راب", nameTr: "Balonlu naylon", img: "https://images.unsplash.com/photo-1556227701-6f723a219926?q=80&w=1200&auto=format&fit=crop" },
              { id: "sh-3", nameAr: "لاصق تغليف", nameTr: "Bant", img: "https://images.unsplash.com/photo-1580463336221-3760fd3d3dfb?q=80&w=1200&auto=format&fit=crop" },
              { id: "sh-4", nameAr: "تعبئة ورقية", nameTr: "Kağıt dolgu", img: "https://images.unsplash.com/photo-1580428180163-0c0b2a3f1ad0?q=80&w=1200&auto=format&fit=crop" },
            ].map((p) => (
              <CarouselItem key={p.id} className="basis-3/4 sm:basis-1/2 md:basis-1/3 lg:basis-1/4">
                <div className="rounded-xl overflow-hidden border bg-card h-full flex flex-col">
                  <div className="aspect-[4/3] bg-center bg-cover" style={{ backgroundImage: `url(${p.img})` }} />
                  <div className="p-3 flex-1 flex flex-col gap-2">
                    <div className="text-sm line-clamp-2">{isAr ? p.nameAr : p.nameTr}</div>
                    <div className="mt-auto">
                      <Button onClick={() => add({ id: p.id, name: isAr ? p.nameAr : p.nameTr, image: p.img })} className="w-full">{isAr ? "أضف للسلة" : "Sepete ekle"}</Button>
                    </div>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </section>
    </>
  );
}
