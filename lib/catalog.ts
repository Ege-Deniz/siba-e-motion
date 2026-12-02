import type { Brand, Chapter, Colour, Hotspot, L10n, Model, Spec } from "./types";
import { moreModels } from "./catalog-more";

const L = (en: string, tr: string): L10n => ({ en, tr });
const spec = (ek: string, tk: string, ev: string, tv: string): Spec => ({
  k: L(ek, tk),
  v: L(ev, tv),
});

export const brands: Brand[] = [
  { id: "geely", name: "Geely", models: ["geely-ex5"] },
  { id: "dongfeng", name: "Dongfeng", models: ["dongfeng-box", "dongfeng-007", "dongfeng-vigo"] },
  { id: "riddara", name: "Riddara", models: ["riddara-rd6", "riddara-rd6-econ"] },
  { id: "mg", name: "MG", models: ["mg4-ev"] },
  { id: "forthing", name: "Forthing", models: ["forthing-friday", "forthing-friday-reev"] },
  { id: "maxus", name: "MAXUS", models: ["maxus-mifa-9", "maxus-edeliver-9", "maxus-edeliver-7", "maxus-edeliver-5", "maxus-deliver-7", "maxus-deliver-9", "maxus-t60-max"] },
];

const ex5Colours: Colour[] = [
  { id: "snowy-white", name: "Snowy White", hex: "#eceef0", image: "", spinDir: "white", cutout: true },
  { id: "moonlight-silver", name: "Moonlight Silver", hex: "#b9bec4", image: "", spinDir: "silver", cutout: true },
  { id: "frost-grey", name: "Frost Grey", hex: "#6f757c", image: "", spinDir: "grey", cutout: true },
  { id: "turquoise-green", name: "Turquoise Green", hex: "#8fc7a8", image: "", spinDir: "green", cutout: true },
  { id: "carbon-black", name: "Carbon Black", hex: "#15181d", image: "", spinDir: "black", cutout: true },
];

function chapter(
  eyebrow: L10n,
  title: L10n,
  text: L10n,
  items: L10n[],
  image: string,
): Chapter {
  return { eyebrow, title, text, items, image };
}

function spot(id: string, x: number, y: number, title: L10n, text: L10n): Hotspot {
  return { id, x, y, title, text };
}

export const models: Model[] = [
  {
    slug: "geely-ex5",
    brand: "Geely",
    name: "EX5",
    commercial: false,
    segment: L("SUV", "SUV"),
    powertrain: "ev",
    price: 34500,
    variants: [],
    rangeLabel: L("425 km WLTP", "425 km WLTP"),
    rangeKm: 425,
    rangeCycle: "WLTP",
    power: L("160 kW / 218 hp", "160 kW / 218 hp"),
    accel: "7.1",
    seats: 5,
    payload: null,
    cargo: "410 L",
    kwhPer100: Math.round((60.22 / 425) * 1000) / 10,
    kwhBasis: "wltp",
    warrantyVehicle: L("5 years / 150,000 km", "5 yıl / 150.000 km"),
    warrantyBattery: L("8 years / 160,000 km", "8 yıl / 160.000 km"),
    tagline: L("A quiet SUV with a real studio spin.", "Gerçek bir stüdyo dönüşü olan sessiz bir SUV."),
    lede: L(
      "GEA architecture, a 60.22 kWh Aegis LFP pack, and five photographed paints — each one a 24-frame turn, not a tint.",
      "GEA mimarisi, 60,22 kWh Aegis LFP paket ve beş fotoğraflanmış boya — her biri bir renk filtresi değil, 24 karelik bir dönüş.",
    ),
    hero: "storage/models/geely-ex5/hero.webp",
    spin: { frames: 24 },
    frame: "suv",
    width: 1500,
    height: 1000,
    colours: ex5Colours,
    interiors: [],
    specs: [
      spec("Range", "Menzil", "425 km WLTP", "425 km WLTP"),
      spec("Power", "Güç", "160 kW / 218 hp", "160 kW / 218 hp"),
      spec("0–100", "0–100", "7.1 s", "7,1 sn"),
      spec("Battery", "Batarya", "60.22 kWh Aegis LFP", "60,22 kWh Aegis LFP"),
      spec("DC charge", "DC şarj", "110 kW", "110 kW"),
      spec("Wheelbase", "Dingil mesafesi", "2,750 mm", "2.750 mm"),
      spec("Boot", "Bagaj", "410 L", "410 L"),
      spec("Airbags", "Hava yastığı", "7", "7"),
    ],
    chapters: [
      chapter(
        L("Architecture", "Mimari"),
        L("One platform, four jobs.", "Tek platform, dört iş."),
        L(
          "GEA keeps space, efficiency, safety and pace on the same drawing. The drive unit is an 11-in-1, 160 kW.",
          "GEA alan, verim, güvenlik ve tempoyu aynı çizimde tutar. Tahrik ünitesi 11’i 1 arada, 160 kW.",
        ),
        [
          L("Cell-to-body pack", "Gövdeye entegre paket"),
          L("11-in-1 electric drive, 160 kW", "11’i 1 arada elektrikli tahrik, 160 kW"),
          L("Aegis short-blade LFP", "Aegis kısa bıçak LFP"),
          L("67.2% space use", "%67,2 alan kullanımı"),
        ],
        "storage/models/geely-ex5/features/ex5-silver---10-305751.png",
      ),
      chapter(
        L("Cabin", "Kabin"),
        L("Library quiet at 120 km/h.", "120 km/s’de kütüphane sessizliği."),
        L(
          "68.3 dB at speed. Front seats heat, ventilate, and fold flat. The roof glass is an 11-stop dimmer.",
          "Hızda 68,3 dB. Ön koltuklar ısıtır, havalandırır ve dümdüz katlanır. Tavan camı 11 kademeli kararır.",
        ),
        [
          L("Heated and ventilated fronts", "Isıtmalı ve havalandırmalı önler"),
          L("Flat-folding front seats", "Düz katlanan ön koltuklar"),
          L("11-step panoramic roof", "11 kademeli panoramik tavan"),
          L("256-colour ambient light", "256 renk ambiyans"),
        ],
        "storage/models/geely-ex5/features/ex5-black---16-333c36.png",
      ),
      chapter(
        L("Cockpit", "Kokpit"),
        L("Flyme, at full voice.", "Flyme, tam ses."),
        L(
          "A 15.4-inch 2.5K panel, a 10.2-inch cluster, a 13.8-inch HUD, and 1,000 watts across 16 speakers.",
          "15,4 inç 2.5K panel, 10,2 inç gösterge, 13,8 inç HUD ve 16 hoparlöre yayılan 1.000 watt.",
        ),
        [
          L("15.4\" 2.5K touch", "15,4\" 2.5K dokunmatik"),
          L("13.8\" HUD, 12,000 nits", "13,8\" HUD, 12.000 nit"),
          L("“Hi Geely” voice", "“Hi Geely” ses"),
          L("16 speakers, 1,000 W", "16 hoparlör, 1.000 W"),
        ],
        "storage/models/geely-ex5/features/ex5-green---22-3cac41.png",
      ),
      chapter(
        L("Safety", "Güvenlik"),
        L("Five stars, twice.", "Beş yıldız, iki kez."),
        L(
          "Euro NCAP and ANCAP five stars. Seven airbags and a cage with eight horizontal and two vertical rails.",
          "Euro NCAP ve ANCAP beş yıldız. Yedi hava yastığı, sekiz yatay ve iki dikey raylı kafes.",
        ),
        [
          L("Adaptive cruise", "Adaptif hız sabitleyici"),
          L("Automatic emergency braking", "Otomatik acil fren"),
          L("Automatic lane change", "Otomatik şerit değiştirme"),
          L("Blind spot and door warning", "Kör nokta ve kapı uyarısı"),
        ],
        "storage/models/geely-ex5/features/ex5-white---1-4ef912.png",
      ),
    ],
    hotspots: [
      spot("lamp", 22, 52, L("Lamp signature", "Far imzası"), L("A thin daytime line, not a face full of chrome.", "Krom dolu bir yüz değil, ince bir gündüz çizgisi.")),
      spot("roof", 58, 30, L("Dimming roof", "Kararan tavan"), L("Eleven steps of glass, from open sky to shade.", "Açık gökyüzünden gölgeye on bir kademe cam.")),
      spot("wheel", 40, 74, L("Aero wheel", "Aero jant"), L("Closed faces, so the 425 km WLTP is not spent on the wind.", "Kapalı yüzeyler; 425 km WLTP rüzgara gitmesin.")),
      spot("cabin", 62, 46, L("Flyme glass", "Flyme camı"), L("The cockpit is a black band. The light stays outside, on the paint.", "Kokpit siyah bir bant. Işık dışarıda, boyada kalır.")),
    ],
    gallery: [
      "storage/models/geely-ex5/gallery/hero-308cb5.webp",
      "storage/models/geely-ex5/gallery/ex5-grey---7-9a7cb0.png",
      "storage/models/geely-ex5/gallery/ex5-green---13-0cd943.png",
      "storage/models/geely-ex5/gallery/ex5-white---19-75ea02.png",
      "storage/models/geely-ex5/gallery/ex5-black---4-55d4d8.png",
    ],
  },
  {
    slug: "dongfeng-007",
    brand: "Dongfeng",
    name: "007",
    commercial: false,
    segment: L("Fastback", "Fastback"),
    powertrain: "ev",
    price: 36500,
    variants: [
      {
        id: "620-pro",
        label: "620 PRO",
        price: 36500,
        specs: [
          spec("Power", "Güç", "200 kW", "200 kW"),
          spec("Torque", "Tork", "320 Nm", "320 Nm"),
          spec("0–100", "0–100", "5.8 s", "5,8 sn"),
          spec("Range", "Menzil", "520 km WLTP", "520 km WLTP"),
          spec("Battery", "Batarya", "70.26 kWh LFP", "70,26 kWh LFP"),
          spec("DC 30–80%", "DC %30–80", "26 min", "26 dk"),
          spec("Peak DC", "Maks. DC", "200 kW", "200 kW"),
          spec("Drag", "Sürtünme", "0.209 Cd", "0,209 Cd"),
        ],
      },
      {
        id: "540-e2-awd",
        label: "540 E2 AWD",
        price: 39500,
        specs: [
          spec("Power", "Güç", "400 kW", "400 kW"),
          spec("Torque", "Tork", "640 Nm", "640 Nm"),
          spec("0–100", "0–100", "3.9 s", "3,9 sn"),
          spec("Range", "Menzil", "389 km WLTP", "389 km WLTP"),
          spec("Battery", "Batarya", "70.26 kWh LFP", "70,26 kWh LFP"),
          spec("DC 30–80%", "DC %30–80", "26 min", "26 dk"),
          spec("Peak DC", "Maks. DC", "200 kW", "200 kW"),
          spec("Drive", "Çekiş", "Dual-motor AWD", "Çift motor AWD"),
        ],
      },
    ],
    rangeLabel: L("520 km WLTP", "520 km WLTP"),
    rangeKm: 520,
    rangeCycle: "WLTP",
    power: L("200 kW, or 400 kW AWD", "200 kW, ya da 400 kW AWD"),
    accel: "3.9",
    seats: 5,
    payload: null,
    cargo: "452 L",
    kwhPer100: Math.round((70.26 / 520) * 1000) / 10,
    kwhBasis: "wltp",
    warrantyVehicle: L("6 years / 200,000 km", "6 yıl / 200.000 km"),
    warrantyBattery: L("8 years / 200,000 km", "8 yıl / 200.000 km"),
    tagline: L("A fastback with a 0.209 Cd hush.", "0,209 Cd’lik bir sessizliği olan fastback."),
    lede: L(
      "Two trims, four real paints, two real cabins. The long-range car is 520 km WLTP. The AWD car is 3.9 seconds and 389 km WLTP. The old “620” figure is a trim name, not the test.",
      "İki donanım, dört gerçek boya, iki gerçek kabin. Uzun menzil 520 km WLTP. AWD 3,9 saniye ve 389 km WLTP. Eski “620” bir donanım adıdır, test sonucu değil.",
    ),
    hero: "storage/models/dongfeng-007/hero.webp",
    spin: null,
    frame: "plate",
    width: 1920,
    height: 1024,
    colours: [
      { id: "morning-white", name: "Morning White", hex: "#e9ebee", image: "storage/models/dongfeng-007/ext/007-Morning-White-354df8.jpg", cutout: false },
      { id: "stone-grey", name: "Stone Grey", hex: "#8a8f96", image: "storage/models/dongfeng-007/ext/007-Stone-Grey-425f26.jpg", cutout: false },
      { id: "sun-gold", name: "Sun Gold", hex: "#c9a25a", image: "storage/models/dongfeng-007/ext/007-Sun-Gold-51dc33.jpg", cutout: false },
      { id: "night-shadow-black", name: "Night Shadow Black", hex: "#15181d", image: "storage/models/dongfeng-007/ext/007-Night-Shadow-Black-d37074.jpg", cutout: false },
    ],
    interiors: [
      { id: "grey-black", name: "Grey & Black", hex: "#4a4d52", image: "storage/models/dongfeng-007/int/007-RWD-Interior-Grey-Black-486228.jpg", variantId: "620-pro" },
      { id: "white-grey", name: "White & Grey", hex: "#d9d9d6", image: "storage/models/dongfeng-007/int/007-AWD-Interior-White-Grey-f9f5fa.jpg", variantId: "540-e2-awd" },
    ],
    specs: [],
    chapters: [
      chapter(
        L("Charge", "Şarj"),
        L("Twenty-six minutes, then leave.", "Yirmi altı dakika, sonra çık."),
        L("30–80% on DC in 26 minutes. Peak 200 kW. AC tops out at 7 kW, with a heat pump minding the pack.", "DC’de %30–80, 26 dakika. Tepe 200 kW. AC 7 kW, paketi ısı pompası kollar."),
        [L("26 min, 30–80%", "26 dk, %30–80"), L("200 kW DC", "200 kW DC"), L("7 kW AC", "7 kW AC"), L("Type 2 / CCS", "Type 2 / CCS")],
        "storage/models/dongfeng-007/features/007-fast-flexible-charging-56cec0.jpg",
      ),
      chapter(
        L("Assist", "Destek"),
        L("A camera that looks all the way round.", "Tam tur bakan bir kamera."),
        L("Stop-and-go cruise, lane keeping, blind-spot watch, and a 540° camera. Emergency braking sees people and cars.", "Dur-kalk hız sabitleme, şerit tutma, kör nokta ve 540° kamera. Acil fren insanı ve aracı görür."),
        [L("Stop & Go cruise", "Dur-kalk hız sabitleme"), L("Lane keeping", "Şerit tutma"), L("540° camera", "540° kamera"), L("Pedestrian and vehicle AEB", "Yaya ve araç AEB")],
        "storage/models/dongfeng-007/features/007-advanced-driver-assistance-systems-5cac2d.jpg",
      ),
      chapter(
        L("Cabin", "Kabin"),
        L("Snapdragon, nineteen speakers.", "Snapdragon, on dokuz hoparlör."),
        L("An 8155 chip, a 15.6-inch panel, an 8.8-inch cluster, WANOS audio, and 50 watts of wireless charge.", "8155 yonga, 15,6 inç panel, 8,8 inç gösterge, WANOS ses ve 50 watt kablosuz şarj."),
        [L("15.6\" centre", "15,6\" merkez"), L("8.8\" cluster", "8,8\" gösterge"), L("19-speaker WANOS", "19 hoparlör WANOS"), L("64-colour ambient", "64 renk ambiyans")],
        "storage/models/dongfeng-007/features/007-technology-and-infotainment-0dcd23.jpg",
      ),
    ],
    hotspots: [
      spot("cd", 48, 42, L("0.209 Cd", "0,209 Cd"), L("The roof falls like a single stroke. That is the range.", "Tavan tek bir fırça darbesi gibi iner. Menzil orada.")),
      spot("lamp", 72, 58, L("104 LEDs", "104 LED"), L("A lamp that writes, rather than a bucket of light.", "Bir kova ışık değil, yazan bir far.")),
      spot("wheel", 58, 74, L("19-inch", "19 inç"), L("The AWD car hides a red caliper. The long-range car hides its appetite.", "AWD kırmızı bir kaliper saklar. Uzun menzil iştahını saklar.")),
    ],
    gallery: [
      "storage/models/dongfeng-007/gallery/007-slide-14-lg-cec6eb.jpg",
      "storage/models/dongfeng-007/gallery/007-slide-9-lg-1dc0f6.jpg",
      "storage/models/dongfeng-007/gallery/007-slide-10-lg-d1cb60.jpg",
      "storage/models/dongfeng-007/gallery/007-slide-11-lg-ee2a6d.jpg",
      "storage/models/dongfeng-007/gallery/007-slide-12-lg-a202db.jpg",
      "storage/models/dongfeng-007/gallery/007-slide-13-lg-7eb96b.jpg",
    ],
  },
  {
    slug: "dongfeng-box",
    brand: "Dongfeng",
    name: "BOX",
    commercial: false,
    segment: L("City car", "Şehir otomobili"),
    powertrain: "ev",
    price: 19900,
    variants: [
      { id: "e2", label: "E2", price: 19900 },
      { id: "e3", label: "E3", price: 23500 },
    ],
    rangeLabel: L("317 km WLTP", "317 km WLTP"),
    rangeKm: 317,
    rangeCycle: "WLTP",
    rangeAlt: { km: 430, cycle: "CLTC" },
    power: L("70 kW / 95 hp", "70 kW / 95 hp"),
    accel: null,
    seats: 5,
    payload: null,
    cargo: "945 L folded",
    kwhPer100: Math.round((43 / 317) * 1000) / 10,
    kwhBasis: "wltp",
    warrantyVehicle: L("6 years / 200,000 km", "6 yıl / 200.000 km"),
    warrantyBattery: L("8 years / 200,000 km", "8 yıl / 200.000 km"),
    tagline: L("The city car, photographed in seven paints.", "Yedi boyada fotoğraflanmış şehir otomobili."),
    lede: L(
      "317 km WLTP, 430 km CLTC, a 43 kWh pack, 2,663 mm between the axles. 95 hp is 70 kW — one figure, not two arguments. 0–100 is not published, so it is not shown.",
      "317 km WLTP, 430 km CLTC, 43 kWh paket, akslar arası 2.663 mm. 95 hp, 70 kW’dir — iki iddia değil, tek rakam. 0–100 yayımlı değil, o yüzden yok.",
    ),
    hero: "storage/models/dongfeng-box/hero.webp",
    spin: null,
    frame: "plate",
    width: 1920,
    height: 1024,
    colours: [
      { id: "twilight-white", name: "Twilight White", hex: "#eceef0", image: "storage/models/dongfeng-box/ext/BOX-Twilight-White-c2d9c4.jpg", cutout: false },
      { id: "glacial-silver", name: "Glacial Silver", hex: "#b9bec4", image: "storage/models/dongfeng-box/ext/BOX-Glacial-Silver-6b7be8.jpg", cutout: false },
      { id: "icy-blue", name: "Icy Blue", hex: "#9cc3e0", image: "storage/models/dongfeng-box/ext/BOX-Icy-Blue-80cca8.jpg", cutout: false },
      { id: "icy-blue-stone", name: "Icy Blue + Stone White", hex: "#b7d3e6", image: "storage/models/dongfeng-box/ext/BOX-Icy-Blue-Stone-White-4943cd.jpg", cutout: false },
      { id: "electric-green-stone", name: "Electric Green + Stone White", hex: "#8fd08a", image: "storage/models/dongfeng-box/ext/BOX-Electric-Green-Stone-White-f7072b.jpg", cutout: false },
      { id: "metropolitan-red-stone", name: "Metropolitan Red + Stone White", hex: "#c0392b", image: "storage/models/dongfeng-box/ext/BOX-Met-Red-Stone-White-a7532e.jpg", cutout: false },
      { id: "aurora-purple-stone", name: "Aurora Purple + Stone White", hex: "#8e7cc3", image: "storage/models/dongfeng-box/ext/BOX-Aurora-Purple-Stone-White-1c3fe7.jpg", cutout: false },
    ],
    interiors: [
      { id: "grey-black", name: "Grey & Black", hex: "#4a4d52", image: "storage/models/dongfeng-box/int/BOX-interior-Grey-Black-e30fb7.jpg" },
      { id: "white-black", name: "White & Black", hex: "#e7e4df", image: "storage/models/dongfeng-box/int/Box-Interior-White-Black-7adf0f.jpg" },
      { id: "purple-white", name: "Purple & White", hex: "#b7a6d6", image: "storage/models/dongfeng-box/int/BOX-interior-Purple-White-f657cf.jpg", onlyColourId: "aurora-purple-stone" },
    ],
    specs: [
      spec("Range", "Menzil", "317 km WLTP · 430 km CLTC", "317 km WLTP · 430 km CLTC"),
      spec("Battery", "Batarya", "43 kWh", "43 kWh"),
      spec("Power", "Güç", "70 kW / 95 hp", "70 kW / 95 hp"),
      spec("DC 30–80%", "DC %30–80", "30 min", "30 dk"),
      spec("Efficiency", "Verim", "91.9%", "%91,9"),
      spec("Wheelbase", "Dingil mesafesi", "2,663 mm", "2.663 mm"),
      spec("Boot, folded", "Bagaj, katlı", "945 L", "945 L"),
      spec("Screens", "Ekranlar", "12\" + 5\"", "12\" + 5\""),
      spec("Airbags", "Hava yastığı", "6", "6"),
    ],
    chapters: [
      chapter(
        L("Room", "Hacim"),
        L("A small car with a long wheelbase.", "Uzun dingilli küçük bir araba."),
        L("2,663 mm between the wheels. Five seats, a drawer-like cabin, and 945 litres when the rear folds.", "Tekerlekler arası 2.663 mm. Beş koltuk, çekmeceli bir kabin ve arka katlanınca 945 litre."),
        [L("945 L folded", "Katlı 945 L"), L("32-colour ambient", "32 renk ambiyans"), L("Diamond-pattern trim", "Elmas desenli kaplama")],
        "storage/models/dongfeng-box/features/box-features-bg-spacious-and-smart-interior-8e7841.jpg",
      ),
      chapter(
        L("Drive", "Sürüş"),
        L("91.9 percent, and then the road.", "Yüzde 91,9, sonra yol."),
        L("The Mach E 10-in-1 drive unit. 30–80% in half an hour. WLTP and CLTC are both printed, and never mixed.", "Mach E 10’u 1 arada tahrik. %30–80 yarım saatte. WLTP ve CLTC ikisi de yazılır, asla karıştırılmaz."),
        [L("317 km WLTP", "317 km WLTP"), L("430 km CLTC", "430 km CLTC"), L("30 min, 30–80%", "30 dk, %30–80")],
        "storage/models/dongfeng-box/features/box-features-bg-performance-4-fd4f2a.jpg",
      ),
      chapter(
        L("Watch", "Göz"),
        L("Six airbags and a transparent chassis.", "Altı hava yastığı ve şeffaf bir şasi."),
        L("A 360° camera, lane keeping, traffic-jam assist, and three steering weights.", "360° kamera, şerit tutma, sıkışıklık desteği ve üç direksiyon ağırlığı."),
        [L("6 airbags", "6 hava yastığı"), L("360° camera", "360° kamera"), L("Automatic park", "Otomatik park")],
        "storage/models/dongfeng-box/features/box-features-brake-assist-d87c67.jpg",
      ),
    ],
    hotspots: [
      spot("lamp", 30, 52, L("One line of light", "Tek çizgi ışık"), L("The face is a single lamp. The smile is the bumper, not a grille.", "Yüz tek bir far. Gülümseme ızgara değil, tampon.")),
      spot("roof", 62, 34, L("Two-tone roof", "İki ton tavan"), L("Stone White sits only on the paints that ask for it.", "Stone White yalnızca onu isteyen boyalarda durur.")),
      spot("wheel", 48, 76, L("City wheel", "Şehir jantı"), L("Small diameter, so the cabin can be tall.", "Küçük çap, kabin yüksek olabilsin diye.")),
    ],
    gallery: [
      "storage/models/dongfeng-box/gallery/DFM0096-BOX-web-975x725-features-v2-bb80d6.jpg",
      "storage/models/dongfeng-box/gallery/box-interior-slide-1-lg-598cfe.jpg",
      "storage/models/dongfeng-box/gallery/box-interior-slide-2-lg-b2142b.jpg",
      "storage/models/dongfeng-box/gallery/box-interior-slide-4-lg-f1f5fb.jpg",
      "storage/models/dongfeng-box/gallery/box-interior-slide-5-lg-1467d9.jpg",
    ],
  },
  ...moreModels,
];

export function getModel(slug: string): Model | undefined {
  return models.find((model) => model.slug === slug);
}

export function getBrand(id: string): Brand | undefined {
  return brands.find((brand) => brand.id === id);
}
