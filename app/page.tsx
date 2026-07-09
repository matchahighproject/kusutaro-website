import Header, { MobileCallBar } from "@/components/Header";
import Footer from "@/components/Footer";
import {
  Hero,
  Intro,
  Story,
  Kodawari,
  Cuisine,
  Interior,
  Gallery,
  Access,
  Reserve,
} from "@/components/Sections";
import { SITE } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: SITE.shortName,
  alternateName: SITE.name,
  url: SITE.url,
  image: `${SITE.url}/images/hero.jpg`,
  telephone: "+81-77-523-0676",
  servesCuisine: ["ステーキ", "洋食", "近江牛"],
  priceRange: "￥3,000〜￥14,999",
  address: {
    "@type": "PostalAddress",
    postalCode: SITE.postalCode,
    addressRegion: "滋賀県",
    addressLocality: "大津市",
    streetAddress: "中央2-1-9",
    addressCountry: "JP",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "11:30",
      closes: "13:40",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "17:30",
      closes: "21:00",
    },
  ],
  acceptsReservations: "True",
  smokingAllowed: false,
  sameAs: [SITE.instagram],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <main className="pb-[70px] md:pb-0">
        <Hero />
        <Intro />
        <Story />
        <Kodawari />
        <Cuisine />
        <Interior />
        <Gallery />
        <Access />
        <Reserve />
      </main>
      <Footer />
      <MobileCallBar />
    </>
  );
}
