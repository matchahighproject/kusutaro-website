import Image from "next/image";
import FadeIn from "./FadeIn";
import { SITE } from "@/lib/site";

/* ============ HOME / HERO ============ */
export function Hero() {
  return (
    <section
      id="home"
      data-screen-label="HOME"
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      <Image
        src="/images/hero.jpg"
        alt="くすたろうの暖簾"
        fill
        priority
        sizes="100vw"
        className="animate-hero-drift object-cover motion-reduce:animate-none"
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(30,22,16,0.35)_0%,rgba(30,22,16,0.78)_78%,rgba(30,22,16,0.92)_100%)]" />
      <div className="pointer-events-none absolute inset-[22px] border border-brass/40" />
      <div className="relative flex flex-col items-center px-6 pb-[90px] pt-[120px] text-center text-washi">
        <span className="mb-[30px] inline-flex rounded-full bg-washi/95 p-3.5 shadow-[0_8px_40px_rgba(0,0,0,0.35)]">
          <Image
            src="/images/logo.jpg"
            alt=""
            aria-hidden
            width={64}
            height={63}
            className="h-auto w-[clamp(52px,7vw,72px)] mix-blend-multiply"
          />
        </span>
        <p className="mb-[22px] text-[13px] tracking-[0.5em] text-washi [text-indent:0.5em] [text-shadow:0_2px_12px_rgba(0,0,0,0.6)]">
          滋賀・大津　近江牛・洋食レストラン
        </p>
        <h1 className="font-mincho text-[clamp(46px,8.5vw,92px)] font-medium leading-[1.15] tracking-[0.3em] [text-indent:0.3em] [text-shadow:0_4px_30px_rgba(0,0,0,0.5)]">
          くすたろう
        </h1>
        <div className="mx-auto mb-[30px] mt-[34px] h-[clamp(40px,6vw,64px)] w-px bg-brass" />
        <p className="font-mincho text-[clamp(15px,2vw,18px)] leading-[2.4] tracking-[0.22em] text-washi/90">
          毛利志満牧場の黒毛和牛を
          <br />
          店主がひとり、鉄板で一枚ずつ。
        </p>
        <div className="mt-11">
          <a
            href={SITE.telHref}
            className="inline-flex items-center gap-2.5 border border-brass bg-umber/40 px-[34px] py-[15px] text-sm tracking-[0.18em] text-ivory transition-colors hover:border-bordeaux hover:bg-bordeaux"
          >
            電話で予約する　{SITE.tel}
          </a>
        </div>
        <p className="mt-5 text-[11.5px] tracking-[0.2em] text-ivory/60">
          {SITE.hours}　{SITE.closed}
        </p>
      </div>
    </section>
  );
}

/* ============ 導入 ============ */
export function Intro() {
  return (
    <section className="bg-umber px-6 py-[clamp(90px,12vw,160px)]">
      <FadeIn className="mx-auto max-w-[680px] text-center">
        <p className="mb-3.5 text-[11px] tracking-[0.5em] text-brass [text-indent:0.5em]">
          近江のよき肉を、一枚の鉄板から
        </p>
        <p className="font-mincho text-[clamp(21px,3vw,28px)] leading-[2.5] tracking-[0.18em] text-ivory">
          よい肉を、よい素材で、
          <br />
          目の前の鉄板で焼く。
          <br />
          それだけを、まっすぐに。
        </p>
        <div className="mx-auto mt-11 h-px w-[52px] bg-brass" />
      </FadeIn>
    </section>
  );
}

/* ============ 店主について ============ */
export function Story() {
  return (
    <section
      id="story"
      data-screen-label="店主について"
      className="scroll-mt-[76px] bg-umber-2 px-6 py-[clamp(90px,11vw,150px)]"
    >
      <div className="mx-auto max-w-[1160px]">
        <div className="grid items-center gap-[clamp(40px,6vw,90px)] md:grid-cols-2">
          <FadeIn>
            <figure className="relative m-0">
              <div className="pointer-events-none absolute -bottom-[18px] -right-[18px] left-[18px] top-[18px] border border-brass/45" />
              <Image
                src="/images/chef.jpg"
                alt="鉄板の前に立つ店主・溝口武"
                width={480}
                height={360}
                sizes="(max-width: 768px) 100vw, 50vw"
                className="relative aspect-[4/3] w-full object-cover contrast-[1.02] saturate-[0.92]"
              />
              <figcaption className="relative mt-[30px] text-[11.5px] tracking-[0.24em] text-brass">
                カウンターの向こう、いつもの場所で
              </figcaption>
            </figure>
          </FadeIn>
          <FadeIn>
            <p className="mb-3 text-[11px] tracking-[0.5em] text-brass">
              CHEF &amp; OWNER
            </p>
            <h2 className="mb-1.5 font-mincho text-[clamp(30px,4.2vw,44px)] font-medium tracking-[0.2em] text-ivory">
              店主について
            </h2>
            <p className="mb-[34px] text-[12.5px] tracking-[0.24em] text-ivory/60">
              シェフ　
              <span className="font-mincho text-[19px] tracking-[0.3em] text-brass-light">
                溝口 武
              </span>
            </p>
            <p className="mb-[22px] text-[14.5px] leading-[2.4] tracking-[0.07em] text-ivory/85">
              十五歳で料理の世界に入りました。以来、包丁と鉄板ひとすじ。近江八幡の近江牛の名店「毛利志満」でシェフを務めたのち、大津のまちに「くすたろう」をひらきました。
            </p>
            <p className="mb-[34px] text-[14.5px] leading-[2.4] tracking-[0.07em] text-ivory/85">
              店は今も、店主ひとりで営んでいます。仕込みも、焼きも、お見送りも。ひとりでやれる広さの店で、目の届く数だけのお客様に、その日いちばんの肉をお出しする。それがこの店の変わらないかたちです。
            </p>
            <div className="flex items-stretch gap-[18px]">
              <div className="w-px shrink-0 bg-brass" />
              <p className="font-mincho text-[clamp(16px,2vw,19px)] leading-[2.3] tracking-[0.12em] text-ivory">
                よい肉は、ごまかしがきかない。
                <br />
                だから正直に焼くだけです。
              </p>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

/* ============ こだわり ============ */
const KODAWARI = [
  {
    num: "壱",
    title: "近江牛へのこだわり",
    img: "/images/p05.jpg",
    imgAlt: "鉄板で焼き上げた近江牛のステーキ",
    imgW: 1280,
    imgH: 960,
    body: (
      <>
        <p className="mb-[18px] text-[15px] leading-[2.4] tracking-[0.06em]">
          <strong className="font-medium text-walnut">
            肉は、毛利志満牧場の黒毛和牛。
          </strong>
          店主が修業を積んだ近江八幡「毛利志満」、その牧場で育てられた近江牛だけを使います。
        </p>
        <p className="text-[15px] leading-[2.4] tracking-[0.06em]">
          どこの、誰が育てた牛か。それをはっきり言える肉しか、この店の鉄板にはのせません。
        </p>
      </>
    ),
  },
  {
    num: "弐",
    title: "素材へのこだわり",
    img: "/images/p09.jpg",
    imgAlt: "季節の素材を使った一皿",
    imgW: 1280,
    imgH: 960,
    flip: true,
    body: (
      <>
        <p className="mb-5 text-[15px] leading-[2.4] tracking-[0.06em]">
          脇役にも、産地と作り手があります。
        </p>
        <ul className="mb-5 grid list-none gap-3.5 p-0">
          {[
            ["米", "佐渡のコシヒカリ"],
            ["醤油", "滋賀県長浜の三年もの"],
            ["味噌", "地元大津の本作り"],
          ].map(([label, value]) => (
            <li
              key={label}
              className="flex items-baseline gap-[18px] border-b border-brass/30 pb-[13px] font-mincho text-[16.5px] tracking-[0.1em] text-walnut"
            >
              <span className="w-[3.2em] shrink-0 text-[12.5px] tracking-[0.3em] text-brass">
                {label}
              </span>
              {value}
            </li>
          ))}
        </ul>
        <p className="text-[15px] leading-[2.4] tracking-[0.06em]">
          よい肉を受けとめるのは、よい米と、よい調味料。ひとつずつ、納得したものだけを選んでいます。
        </p>
      </>
    ),
  },
  {
    num: "参",
    title: "焼きへのこだわり",
    img: "/images/p12.jpg",
    imgAlt: "カウンター奥の鉄板で調理する店主",
    imgW: 320,
    imgH: 240,
    body: (
      <>
        <p className="mb-[18px] text-[15px] leading-[2.4] tracking-[0.06em]">
          焼くのは、店主ひとり。一枚ごとに肉の顔を見て、火加減を決めます。十五の歳から積み重ねてきた手仕事は、道具でも、レシピでも、置き換えられません。
        </p>
        <p className="text-[15px] leading-[2.4] tracking-[0.06em]">
          鉄板の音と香りも、ごちそうのうち。焼き上がるまでの時間ごと、味わっていただけたら幸いです。
        </p>
      </>
    ),
  },
];

export function Kodawari() {
  return (
    <section
      id="kodawari"
      data-screen-label="くすたろうのこだわり"
      className="scroll-mt-[76px] bg-washi px-6 py-[clamp(90px,11vw,150px)] text-ink"
    >
      <div className="mx-auto max-w-[1120px]">
        <FadeIn className="mb-[clamp(56px,8vw,100px)] text-center">
          <p className="mb-3 text-[11px] tracking-[0.5em] text-brass [text-indent:0.5em]">
            PHILOSOPHY
          </p>
          <h2 className="mb-[22px] font-mincho text-[clamp(30px,4.2vw,44px)] font-medium tracking-[0.22em] text-walnut">
            くすたろうのこだわり
          </h2>
          <div className="mx-auto h-px w-[52px] bg-brass" />
        </FadeIn>

        {KODAWARI.map((item, i) => (
          <FadeIn key={item.num}>
            <article
              className={`grid items-center gap-[clamp(36px,5vw,80px)] py-[clamp(40px,6vw,72px)] md:grid-cols-2 ${
                i > 0 ? "border-t border-brass/35" : ""
              }`}
            >
              <figure
                className={`relative m-0 ${item.flip ? "md:order-2" : ""}`}
              >
                <span
                  aria-hidden
                  className={`pointer-events-none absolute -top-7 font-mincho text-[clamp(90px,12vw,150px)] leading-none text-brass/15 ${
                    item.flip ? "-right-2.5" : "-left-2.5"
                  }`}
                >
                  {item.num}
                </span>
                <Image
                  src={item.img}
                  alt={item.imgAlt}
                  width={item.imgW}
                  height={item.imgH}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="relative aspect-[4/3] w-full object-cover"
                />
              </figure>
              <div className={item.flip ? "md:order-1" : ""}>
                <h3 className="mb-6 font-mincho text-[clamp(23px,3vw,30px)] font-medium tracking-[0.18em] text-bordeaux">
                  {item.title}
                </h3>
                {item.body}
              </div>
            </article>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

/* ============ お料理 ============ */
export function Cuisine() {
  return (
    <section
      id="cuisine"
      data-screen-label="お料理"
      className="relative scroll-mt-[76px] bg-umber"
    >
      <div className="relative h-[clamp(300px,52vw,560px)] overflow-hidden">
        <Image
          src="/images/p05.jpg"
          alt="近江牛ステーキ"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(36,28,22,0.55)_0%,rgba(36,28,22,0.1)_40%,rgba(36,28,22,0.92)_100%)]" />
        <div className="absolute inset-x-0 bottom-[clamp(28px,5vw,56px)] text-center">
          <p className="mb-3 text-[11px] tracking-[0.5em] text-brass-light [text-indent:0.5em]">
            CUISINE
          </p>
          <h2 className="font-mincho text-[clamp(30px,4.2vw,44px)] font-medium tracking-[0.24em] text-washi [text-shadow:0_3px_24px_rgba(0,0,0,0.5)]">
            お料理
          </h2>
        </div>
      </div>
      <div className="mx-auto max-w-[900px] px-6 pb-[clamp(90px,11vw,150px)] pt-[clamp(56px,8vw,100px)]">
        <FadeIn>
          <p className="mx-auto mb-[clamp(48px,7vw,80px)] max-w-[34em] text-center text-[14.5px] leading-[2.5] tracking-[0.08em] text-ivory/85">
            近江牛のステーキを軸にした、鉄板と洋食のコース仕立て。
            <br />
            前菜からデザートまで、店主がひとりで仕上げます。
          </p>
        </FadeIn>
        <div className="grid gap-[clamp(36px,5vw,72px)] md:grid-cols-2">
          <FadeIn className="border border-brass/35 p-[clamp(28px,4vw,44px)]">
            <p className="mb-1.5 text-[11px] tracking-[0.44em] text-brass">LUNCH</p>
            <h3 className="mb-5 font-mincho text-[26px] font-medium tracking-[0.26em] text-ivory">
              昼の部
            </h3>
            <p className="mb-[18px] text-sm leading-[2.3] tracking-[0.06em] text-ivory/85">
              近江牛のステーキランチ、ビーフカツカレーなど、洋食仕立てのランチコース。前菜・スープ・デザート・コーヒーまで、昼もコースでお出しします。
            </p>
            <p className="font-mincho text-[15px] tracking-[0.14em] text-brass-light">
              ご予算の目安　￥3,000〜
            </p>
          </FadeIn>
          <FadeIn className="border border-brass/35 p-[clamp(28px,4vw,44px)]">
            <p className="mb-1.5 text-[11px] tracking-[0.44em] text-brass">DINNER</p>
            <h3 className="mb-5 font-mincho text-[26px] font-medium tracking-[0.26em] text-ivory">
              夜の部
            </h3>
            <p className="mb-[18px] text-sm leading-[2.3] tracking-[0.06em] text-ivory/85">
              ヒレ・サーロインなど、その日の近江牛を主役にした会席コース。ワインとともに、鉄板の前でゆっくりとお楽しみください。
            </p>
            <p className="font-mincho text-[15px] tracking-[0.14em] text-brass-light">
              ご予算の目安　￥10,000〜
            </p>
          </FadeIn>
        </div>
        <FadeIn>
          <p className="mt-[clamp(36px,5vw,56px)] text-center text-[12.5px] tracking-[0.14em] text-ivory/55">
            仕入れにより内容が変わります。コースの詳細はお電話にてお尋ねください。
          </p>
        </FadeIn>
      </div>
    </section>
  );
}

/* ============ 店内 ============ */
export function Interior() {
  return (
    <section
      id="tennai"
      data-screen-label="店内"
      className="scroll-mt-[76px] bg-umber-2 px-6 py-[clamp(90px,11vw,150px)]"
    >
      <div className="mx-auto max-w-[1160px]">
        <FadeIn className="mb-[clamp(40px,6vw,72px)] text-center">
          <p className="mb-3 text-[11px] tracking-[0.5em] text-brass [text-indent:0.5em]">
            INTERIOR
          </p>
          <h2 className="mb-5 font-mincho text-[clamp(30px,4.2vw,44px)] font-medium tracking-[0.22em] text-ivory">
            店内
          </h2>
          <p className="mx-auto max-w-[34em] text-sm leading-[2.4] tracking-[0.07em] text-ivory/80">
            鉄板を望むカウンター席と、落ち着いたテーブル席。
            <br />
            全席禁煙。貸切のご相談も承ります。
          </p>
        </FadeIn>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <FadeIn className="relative min-h-[240px] sm:col-span-2">
            <Image
              src="/images/p08.jpg"
              alt="テーブル席"
              fill
              sizes="(max-width: 1024px) 100vw, 66vw"
              className="object-cover saturate-[0.94]"
            />
          </FadeIn>
          <FadeIn className="relative min-h-[240px]">
            <Image
              src="/images/p12.jpg"
              alt="鉄板とカウンター"
              fill
              sizes="(max-width: 640px) 100vw, 33vw"
              className="object-cover saturate-[0.94]"
            />
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

/* ============ ギャラリー ============ */
const GALLERY = [
  { src: "/images/home-a.jpg", alt: "くすたろうの外観（昼）", span: "col-span-2 row-span-2" },
  { src: "/images/p04.jpg", alt: "木の看板「くすたろう」" },
  { src: "/images/home-b.jpg", alt: "くすたろうの外観（夜）" },
  { src: "/images/p07.jpg", alt: "店の入口と暖簾" },
  { src: "/images/p01.jpg", alt: "通りに面した外観" },
  { src: "/images/p09.jpg", alt: "季節の一皿", span: "row-span-2" },
  { src: "/images/p06.jpg", alt: "店の前の通り" },
  { src: "/images/p11.jpg", alt: "大津百町まちなかバル No.1 の賞状" },
  { src: "/images/p02.jpg", alt: "店内のテーブル席" },
];

export function Gallery() {
  return (
    <section
      id="gallery"
      data-screen-label="ギャラリー"
      className="scroll-mt-[76px] bg-umber px-6 py-[clamp(90px,11vw,150px)]"
    >
      <div className="mx-auto max-w-[1160px]">
        <FadeIn className="mb-[clamp(40px,6vw,72px)] text-center">
          <p className="mb-3 text-[11px] tracking-[0.5em] text-brass [text-indent:0.5em]">
            GALLERY
          </p>
          <h2 className="font-mincho text-[clamp(30px,4.2vw,44px)] font-medium tracking-[0.22em] text-ivory">
            ギャラリー
          </h2>
        </FadeIn>
        <FadeIn>
          <div className="grid auto-rows-[210px] grid-flow-dense grid-cols-2 gap-3.5 md:grid-cols-4 lg:grid-cols-5">
            {GALLERY.map((g) => (
              <div key={g.src + g.alt} className={`relative ${g.span ?? ""}`}>
                <Image
                  src={g.src}
                  alt={g.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 20vw"
                  className="object-cover saturate-[0.94]"
                />
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

/* ============ アクセス ============ */
const INFO: [string, React.ReactNode][] = [
  ["店名", SITE.name],
  ["住所", `〒${SITE.postalCode} ${SITE.address}`],
  [
    "電話",
    <a key="tel" href={SITE.telHref} className="tracking-[0.08em] text-bordeaux hover:text-brass">
      {SITE.tel}
    </a>,
  ],
  [
    "営業時間",
    <span key="hours">
      水〜日曜
      <br />
      昼 11:30 – 13:40
      <br />
      夜 17:30 – 21:00
    </span>,
  ],
  ["定休日", "月曜・火曜（祝日の場合、営業することがあります）"],
  [
    "アクセス",
    <span key="access">
      京阪 びわ湖浜大津駅から徒歩10分
      <br />
      JR 大津駅から徒歩15分
      <br />
      専用駐車場はございません
    </span>,
  ],
  [
    "お支払い",
    <span key="pay">
      カード可（Master / JCB / AMEX / Diners）
      <br />
      全席禁煙
    </span>,
  ],
];

export function Access() {
  return (
    <section
      id="access"
      data-screen-label="アクセス"
      className="scroll-mt-[76px] bg-washi px-6 py-[clamp(90px,11vw,150px)] text-ink"
    >
      <div className="mx-auto max-w-[1120px]">
        <FadeIn className="mb-[clamp(40px,6vw,72px)] text-center">
          <p className="mb-3 text-[11px] tracking-[0.5em] text-brass [text-indent:0.5em]">
            ACCESS
          </p>
          <h2 className="font-mincho text-[clamp(30px,4.2vw,44px)] font-medium tracking-[0.22em] text-walnut">
            アクセス・店舗情報
          </h2>
        </FadeIn>
        <div className="grid items-start gap-[clamp(32px,5vw,72px)] md:grid-cols-2">
          <FadeIn>
            <dl className="m-0 grid grid-cols-[6em_1fr] text-[14.5px] leading-8 tracking-[0.05em]">
              {INFO.map(([label, value], i) => (
                <div key={label} className="contents">
                  <dt
                    className={`border-t border-brass/40 py-4 text-xs tracking-[0.26em] text-brass ${
                      i === INFO.length - 1 ? "border-b" : ""
                    }`}
                  >
                    {label}
                  </dt>
                  <dd
                    className={`m-0 border-t border-brass/40 py-4 ${
                      i === INFO.length - 1 ? "border-b" : ""
                    }`}
                  >
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </FadeIn>
          <FadeIn className="grid gap-4">
            <iframe
              title="くすたろうの地図（Google Map）"
              src={SITE.mapEmbedSrc}
              className="h-[340px] w-full border border-brass/40 sepia-[0.18] saturate-[0.85]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <Image
              src="/images/home-a.jpg"
              alt="通りから見たくすたろうの外観"
              width={480}
              height={360}
              sizes="(max-width: 768px) 100vw, 50vw"
              className="h-[200px] w-full object-cover"
            />
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

/* ============ ご予約 ============ */
export function Reserve() {
  return (
    <section
      id="reserve"
      data-screen-label="ご予約"
      className="relative scroll-mt-[76px] overflow-hidden bg-umber px-6 py-[clamp(100px,13vw,170px)] text-ivory"
    >
      <Image
        src="/images/home-b.jpg"
        alt=""
        aria-hidden
        fill
        sizes="100vw"
        className="object-cover opacity-20 saturate-[0.8]"
      />
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(36,28,22,0.6),rgba(36,28,22,0.92))]" />
      <FadeIn className="relative mx-auto max-w-[660px] text-center">
        <p className="mb-3 text-[11px] tracking-[0.5em] text-brass-light [text-indent:0.5em]">
          RESERVATION
        </p>
        <h2 className="mb-8 font-mincho text-[clamp(30px,4.2vw,44px)] font-medium tracking-[0.24em]">
          ご予約
        </h2>
        <p className="mb-[42px] text-sm leading-[2.5] tracking-[0.08em] text-ivory/90">
          店主一人で営業しておりますため、ご予約・お問い合わせはお電話のみ承っております。営業中は電話に出られない場合がございますので、その際は時間をおいてお掛け直しください。
        </p>
        <a
          href={SITE.telHref}
          className="inline-block border border-brass bg-umber/50 px-[52px] py-6 font-mincho text-[clamp(30px,5.5vw,46px)] tracking-[0.12em] text-washi transition-colors hover:border-bordeaux hover:bg-bordeaux"
        >
          {SITE.tel}
        </a>
        <p className="mt-[30px] text-xs tracking-[0.2em] text-brass-light">
          受付の目安：営業日の 11:30–13:40 ／ 17:30–21:00
        </p>
      </FadeIn>
    </section>
  );
}
