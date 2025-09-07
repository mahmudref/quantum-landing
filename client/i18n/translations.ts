export type Lang = "tr" | "ar";

export const dirByLang: Record<Lang, "ltr" | "rtl"> = {
  tr: "ltr",
  ar: "rtl",
};

export const translations = {
  tr: {
    brand: {
      name: "Lumin Melamin",
      tagline: "Görülen kalite. Hissedilen detay.",
      initial: "L",
    },
    nav: {
      home: "Ana Sayfa",
      products: "Ürünler",
      features: "Özellikler",
      partners: "İş Ortaklarımız",
      contact: "İletişim",
      quote: "Teklif Al",
    },
    hero: {
      title: "Zamana dayanıklı şıklık için premium melamin paneller",
      subtitle:
        "Çizilme ve neme dayanıklı, ahşap ve mermer dokulu geniş koleksiyon. Konut ve ticari projeler için ideal.",
      ctaBrowse: "Ürünleri Keşfet",
      ctaQuote: "Teklif Al",
      ctaWhatsApp: "WhatsApp'tan Sipariş",
      badges: {
        quality: "Kalite Garantisi",
        delivery: "Hızlı Teslimat",
        finish: "Lüks Yüzey",
      },
    },
    features: {
      title: "Neden Lumin?",
      subtitle:
        "Dayanıklı malzeme, modern tasarım ve doğal dokunuş. Kalite, güven ve geniş seçenekler.",
      items: {
        highResistance: { title: "Yüksek Dayanım", desc: "Çizilme, nem ve günlük kullanıma karşı direnç." },
        ecoFriendly: { title: "Çevre Dostu", desc: "Sürdürülebilirlik standartlarına uygun üretim." },
        colors: { title: "Renk & Dokular", desc: "Gerçeğe yakın ahşap ve mermer seçenekleri." },
        fineFinish: { title: "Üstün Yüzey", desc: "Pürüzsüz ve zarif son katman." },
        fastSupply: { title: "Hızlı Tedarik", desc: "Etkili lojistik ağı ile zamanında teslim." },
        standards: { title: "Standartlara Uygun", desc: "Sıkı ve tutarlı kalite kriterleri." },
      },
    },
    collections: {
      title: "Koleksiyonlarımız",
      subtitle: "Her zevke ve mekâna uygun özenle seçilmiş tasarımlar.",
      categories: {
        woodVeneers: "Ahşap Dokular",
        marbles: "Mermer Dokular",
        solidColors: "Düz Renkler",
        viewAll: "Tümünü Gör",
      },
    },
    partners: { title: "İş Ortaklarımız" },
    cta: {
      title: "Projenize bugün başlayın",
      subtitle:
        "Size uygun koleksiyonu seçmenize yardımcı olalım; detaylı teklif ve tedarik planı sunalım.",
      btnQuote: "Teklif Al",
      btnBrowse: "Koleksiyonlar",
      btnWhatsApp: "WhatsApp'tan Sipariş",
    },
    footer: {
      links: "Bağlantılar",
      newsletterTitle: "Bültene Kaydol",
      newsletterDesc: "Kampanya ve yeni ürünlerden haberdar olun.",
      subscribe: "Abone Ol",
      emailPlaceholder: "E-posta adresiniz",
      contact: {
        phone: "Telefon",
        email: "E-posta",
        address: "Adres: İstanbul, Türkiye",
      },
      rights: (year: number) => `© ${year} Tüm hakları saklıdır - Lumin Melamin`,
    },
    products: {
      title: "Ürünler",
      subtitle:
        "Melamin kaplı çizilme ve neme dayanıklı dekoratif paneller. Filtreleme ve arama ile katalog kurabiliriz.",
    },
    contact: {
      title: "İletişim",
      subtitle: "Size yardımcı olmaktan memnuniyet duyarız. 24 saat içinde dönüş yaparız.",
      name: "Ad Soyad",
      email: "E-posta",
      phone: "Telefon",
      message: "Mesajınız",
      send: "Gönder",
    },
    notFound: {
      title: "404",
      subtitle: "Üzgünüz, sayfa bulunamadı.",
      backHome: "Ana sayfaya dön",
    },
  },
  ar: {
    brand: {
      name: "لومين للميلامين",
      tagline: "جودة تُرى. تفاصيل تُحس.",
      initial: "ل",
    },
    nav: {
      home: "الرئيسية",
      products: "المنتجات",
      features: "المزايا",
      partners: "شركاؤنا",
      contact: "تواصل معنا",
      quote: "احصل على عرض سعر",
    },
    hero: {
      title: "ألواح ميلامين فاخرة لأناقة تدوم",
      subtitle:
        "تشكيلة واسعة من التصاميم الخشبية والرخامية المقاومة للخدش والرطوبة، مثالية للمنازل والمشاريع التجارية.",
      ctaBrowse: "تصفّح المنتجات",
      ctaQuote: "احصل على عرض سعر",
      ctaWhatsApp: "اطلب عبر واتساب",
      badges: {
        quality: "ضمان جودة",
        delivery: "توصيل سريع",
        finish: "تشطيب فاخر",
      },
    },
    features: {
      title: "لماذا تختار لومين؟",
      subtitle: "مواد متينة بتصاميم عصرية ولمسات طبيعية.",
      items: {
        highResistance: { title: "مقاومة عالية", desc: "مقاومة للخدش والرطوبة والتلف اليومي." },
        ecoFriendly: { title: "صديقة للبيئة", desc: "مصنوعة وفق معايير الاستدامة." },
        colors: { title: "ألوان وقشور", desc: "خيارات واسعة بواقعية عالية." },
        fineFinish: { title: "تشطيب ممتاز", desc: "سطح ناعم مع لمسة نهائية راقية." },
        fastSupply: { title: "توريد سريع", desc: "شبكة لوجستية فعّالة." },
        standards: { title: "مطابقة للمواصفات", desc: "معايير جودة صارمة." },
      },
    },
    collections: {
      title: "تشكي��اتنا",
      subtitle: "تصاميم مختارة بعناية.",
      categories: {
        woodVeneers: "قشور خشبية",
        marbles: "رخاميات",
        solidColors: "أحادية اللون",
        viewAll: "مشاهدة الكل",
      },
    },
    partners: { title: "شركاؤنا" },
    cta: {
      title: "ابدأ مشروعك اليوم",
      subtitle: "سنساعدك في اختيار التشكيلة المناسبة وتزويدك بعرض سعر تفصيلي.",
      btnQuote: "طلب عرض سعر",
      btnBrowse: "تشكيلاتنا",
      btnWhatsApp: "اطلب عبر واتساب",
    },
    footer: {
      links: "روابط",
      newsletterTitle: "النشرة البريدية",
      newsletterDesc: "اشترك ليصلك آخر العروض والمنتجات.",
      subscribe: "اشترك",
      emailPlaceholder: "بريدك الإلكتروني",
      contact: {
        phone: "الهاتف",
        email: "البريد",
        address: "العنوان: إسطنبول، تركيا",
      },
      rights: (year: number) => `© ${year} جميع الحقوق محفوظة - لومين للميلامين`,
    },
    products: {
      title: "المنتجات",
      subtitle:
        "ألواح ميلامين مقاومة للخدش والرطوبة. سنبني كتالوجًا كاملًا مع عوامل تصفية وبحث.",
    },
    contact: {
      title: "تواصل معنا",
      subtitle: "يسعدنا سماعك. سنعود إليك خلال 24 ساعة.",
      name: "الاسم الكامل",
      email: "البريد الإلكتروني",
      phone: "الهاتف",
      message: "رسالتك",
      send: "إرسال",
    },
    notFound: {
      title: "404",
      subtitle: "عذرًا، الصفحة غير موجودة.",
      backHome: "العودة للرئيسية",
    },
  },
} as const;

export type Dict = typeof translations;
