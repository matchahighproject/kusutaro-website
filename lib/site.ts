export const SITE = {
  /** 本番URL — Vercelの環境変数 NEXT_PUBLIC_SITE_URL で上書きしてください */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://kusutaro.vercel.app",
  name: "近江牛・洋食レストラン くすたろう",
  shortName: "くすたろう",
  description:
    "滋賀・大津の近江牛・洋食レストラン「くすたろう」。毛利志満牧場の黒毛和牛を、店主が鉄板で一枚ずつ焼き上げます。ご予約はお電話で。077-523-0676",
  tel: "077-523-0676",
  telHref: "tel:0775230676",
  postalCode: "520-0043",
  address: "滋賀県大津市中央2-1-9",
  hours: "水〜日 11:30–13:40 ／ 17:30–21:00",
  closed: "定休日 月・火",
  mapEmbedSrc:
    "https://maps.google.com/maps?q=%E6%BB%8B%E8%B3%80%E7%9C%8C%E5%A4%A7%E6%B4%A5%E5%B8%82%E4%B8%AD%E5%A4%AE2-1-9&z=16&output=embed",
  instagram: "https://www.instagram.com/kusutarou_1/",
} as const;
