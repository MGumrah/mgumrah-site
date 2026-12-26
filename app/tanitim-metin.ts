import type { Locale } from "./locale";

/** Tanıtımın düğme ve sabit metinleri; /tr/tanitim yalnız Türkçeyi, ekran turu iki dili de kullanır. */
const tr = {
  baslik: "Satış, sevkiyat ve finans tek uygulamada",
  giris: "Ekibiniz müşteriye, stoğa, teklife, faturaya ve tahsilata telefondan ya da bilgisayardan ulaşır.",
  sunumuBaslat: "Sunumu başlat",
  ekranSayisi: (n: number) => `${n} ekran`,
  bolumler: "Bölümler",
  buradan: "Buradan başlat",
  tamEkran: (ad: string) => `${ad}: tam ekran göster`,
  alt: (ad: string) => `${ad} ekranı`,
  sonBaslik: "iPhone, Android ve Windows'ta çalışır",
  sonMetin: "Telefonda ve bilgisayarda aynı bilgileri görürsünüz. Sorularınız için bize yazın.",
  sunum: "Sunum",
  kapat: "Sunumu kapat",
  kapanis: "Kapanış",
  basaDon: "Başa dön",
  bolumeGit: (ad: string) => `${ad} bölümüne git`,
  onceki: "Önceki",
  sonraki: "Sonraki",
  iletisim: "İletişim"
};

const en: typeof tr = {
  baslik: "Sales, dispatch and finance in one app",
  giris: "Your team reaches customers, stock, quotes, invoices and collections from a phone or a computer.",
  sunumuBaslat: "Start the presentation",
  ekranSayisi: (n) => `${n} screens`,
  bolumler: "Sections",
  buradan: "Start here",
  tamEkran: (ad) => `${ad}: show full screen`,
  alt: (ad) => `${ad} screen`,
  sonBaslik: "Works on iPhone, Android and Windows",
  sonMetin: "You see the same information on the phone and the computer. Write to us with your questions.",
  sunum: "Presentation",
  kapat: "Close the presentation",
  kapanis: "Closing",
  basaDon: "Back to start",
  bolumeGit: (ad) => `Go to ${ad}`,
  onceki: "Previous",
  sonraki: "Next",
  iletisim: "Contact"
};

export const tanitimMetni: Record<Locale, typeof tr> = { tr, en };

/** İngilizce ekran turu: kimlik → [başlık, metin]; bölümlerde yalnız ad. Türkçesi tanitim-data.ts'te. */
export const ingilizceBolumler: Record<string, string> = {
  ozet: "The day at a glance",
  musteriler: "Customers",
  "urun-fiyat": "Products and prices",
  "teklif-siparis": "Quotes and orders",
  "irsaliye-fatura": "Waybills and invoices",
  "tahsilat-finans": "Collections and finance",
  raporlar: "Reports",
  "sevkiyat-ekip": "Dispatch and team",
  asistan: "Claude assistant",
  yonetim: "Administration and security"
};

export const ingilizceEkranlar: Record<string, [string, string]> = {
  "ana-sayfa": ["Home screen", "This month's sales, collections and pending work as soon as you open the app."],
  arama: ["Search everywhere", "Find a product or a screen from one box, or ask the assistant from the same place."],
  bildirimler: ["Notifications", "New orders, receipts and reminders reach the phone. You choose which ones."],
  cariler: ["Customer list", "Every customer with their balance. Filter by group or sales representative."],
  "cari-karti": ["Customer card", "The balance and all movements on one screen. Quotes and receipts start here too."],
  ekstre: ["Account statement", "Prepare the statement as PDF or Excel and send it to the customer from there."],
  aranacaklar: ["To call today", "List customers with overdue balances, next to the payment promise and its date."],
  stoklar: ["Stock", "Warehouse quantities at once. Search by product name or code."],
  "stok-detay": ["Product details", "See who bought the product, when and for how much, and what is left."],
  muadil: ["Equivalent products", "Group products that replace each other. When one runs out, offer another."],
  kampanyalar: ["Campaigns", "Current campaigns on every sales representative's phone."],
  "teklif-hazirla": ["Preparing a quote", "Pick the product, discount and currency; the quote is ready while you are with the customer."],
  "teklif-pdf": ["Quote PDF", "Create a PDF with prices, without prices or with pictures. Send it by WhatsApp or e-mail."],
  teklifler: ["Quote tracking", "See which quote awaits approval and which became an order."],
  siparisler: ["Pending orders", "Undelivered orders by customer and by product."],
  fabrika: ["Order suggestion", "Calculates how much to order from the sales rate and the stock on hand."],
  irsaliye: ["Issuing a waybill", "A waybill from a quote or from scratch, on the phone."],
  faturalastir: ["Bulk invoicing", "Select the pending waybills and issue their invoices together."],
  fatura: ["Sales invoice", "Send the invoice from the app as an e-Invoice or e-Archive invoice."],
  "gelen-belgeler": ["Incoming e-documents", "Invoices and waybills from suppliers are read and recorded."],
  makbuz: ["Collection receipt", "Cash, cheque or promissory note; the receipt is issued next to the customer."],
  pos: ["Card payment", "Single or instalment payment from the customer's card, on the phone."],
  "cek-senet": ["Cheques and notes", "Cheques and notes in the safe, endorsed or at the bank in one place. Overdue ones stand out."],
  kasa: ["Cash book", "Money in and out, staff advances and what is left in the till."],
  "kar-zarar": ["Profit / Loss", "The month's profit by product group and by customer."],
  "satis-analizi": ["Sales analysis", "Examine sales by customer, product, brand or representative."],
  "tahsilat-raporu": ["Collection report", "How much each representative sold and collected."],
  vade: ["Average due date", "See the average due date of a customer's debt and the overdue amount."],
  mutabakat: ["Reconciliation", "Prepare the reconciliation letter as a PDF and send it."],
  hedefler: ["Commission", "The commission each representative earned from sales and collections, month by month."],
  "tir-takibi": ["Truck tracking", "Goods on the way, the expected arrival date and what the truck carries."],
  "arac-sevk": ["Vehicle dispatch report", "Which vehicle took what to which customer."],
  puantaj: ["Timesheet", "Days worked, leave and overtime. Export as PDF or Excel at month end."],
  mesajlar: ["Team messaging", "The team writes one to one or in groups without leaving the app."],
  "asistan-soru": ["Ask and get an answer", "Ask “Who bought the most this month?” and it answers from your own data."],
  "asistan-teklif": ["Prepare a quote by typing", "Type the products you want and it drafts the quote. It asks you before saving."],
  yetkiler: ["Permissions per person", "You decide who sees which screen and does what."],
  guvenlik: ["Secure sign-in", "The app opens with the phone's lock: fingerprint, face or passcode."]
};
