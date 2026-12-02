import type { Metadata } from "next";
import { isLiveLocale, t } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const lang = isLiveLocale(locale) ? locale : "en";
  return { title: t(lang, "houseTitle"), description: t(lang, "heroDeck") };
}

const copy = {
  en: {
    p1: "SIBA E-Motion is the official distributor in Girne. The floor on Karaoğlanoğlu holds six houses: Geely, Dongfeng, Riddara, MG, Forthing and MAXUS.",
    p2: "The lineup is not a single idea of “electric”. Twelve vehicles are battery-electric. The Friday REEV drives on a motor and carries a petrol extender. Three MAXUS models — Deliver 7, Deliver 9, T60 MAX — are diesel, and the site says so in the same size of type as the rest.",
    p3: "Paint changes only when a real photograph or a real spin frame exists. Where the set has one picture, the colour control stays closed. Nothing is tinted with a filter and called a finish.",
    services: [
      ["01", "Test drive", "The configuration you built — model, trim, paint, cabin — arrives with the WhatsApp note."],
      ["02", "Service", "Maintenance for the cars on this floor, in Girne, not in a call centre script."],
      ["03", "Finance", "Arranged with the showroom. No invented rate is printed here."],
      ["04", "Warranty", "Battery cover reaches eight years only on the electric models that publish it."],
    ],
  },
  tr: {
    p1: "SIBA E-Motion, Girne’deki yetkili distribütördür. Karaoğlanoğlu’ndaki zemin altı markayı tutar: Geely, Dongfeng, Riddara, MG, Forthing ve MAXUS.",
    p2: "Seri tek bir “elektrik” fikri değildir. On iki araç bataryalı elektriklidir. Friday REEV bir motorla gider ve benzinli bir uzatıcı taşır. Üç MAXUS — Deliver 7, Deliver 9, T60 MAX — dizeldir ve site bunu diğerleriyle aynı puntoyla söyler.",
    p3: "Boya yalnızca gerçek bir fotoğraf ya da gerçek bir dönüş karesi varsa değişir. Sette tek kare varsa renk kontrolü kapalı kalır. Hiçbir şey bir filtreyle boyanıp renk diye adlandırılmaz.",
    services: [
      ["01", "Test sürüşü", "Kurduğun konfigürasyon — model, donanım, boya, kabin — WhatsApp notuyla birlikte gelir."],
      ["02", "Servis", "Bu zemindeki arabaların bakımı Girne’de, bir çağrı merkezi metninde değil."],
      ["03", "Finans", "Showroomla kurulur. Burada uydurulmuş bir faiz basılmaz."],
      ["04", "Garanti", "Sekiz yıla varan batarya güvencesi yalnızca bunu yayımlayan elektrikli modellerde geçerlidir."],
    ],
  },
};

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const lang: Locale = isLiveLocale(locale) ? locale : "en";
  const text = lang === "tr" ? copy.tr : copy.en;
  return (
    <article className="prose">
      <p className="mono kicker">{t(lang, "houseKicker")}</p>
      <h1>{t(lang, "houseTitle")}</h1>
      <p>{text.p1}</p>
      <p>{text.p2}</p>
      <p>{text.p3}</p>
      <h2>{t(lang, "servicesTitle")}</h2>
      <ol className="service-list">
        {text.services.map(([index, title, body]) => (
          <li key={index}>
            <span className="mono">{index}</span>
            <div>
              <strong>{title}</strong>
              <p>{body}</p>
            </div>
          </li>
        ))}
      </ol>
    </article>
  );
}
