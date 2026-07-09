import Image from "next/image";
import { SITE } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-brass/25 bg-umber-3 px-6 pb-11 pt-16 text-ivory/80">
      <div className="mx-auto grid max-w-[1120px] items-start gap-10 md:grid-cols-3">
        <div className="flex items-center gap-[18px]">
          <span className="inline-flex rounded-full bg-washi p-2">
            <Image
              src="/images/logo.jpg"
              alt="くすたろうのロゴ"
              width={48}
              height={47}
              className="h-auto w-12 mix-blend-multiply"
            />
          </span>
          <div>
            <p className="font-mincho text-[21px] tracking-[0.24em] text-ivory">
              くすたろう
            </p>
            <p className="mt-1 text-[11px] tracking-[0.2em] text-brass">
              近江牛・洋食レストラン
            </p>
          </div>
        </div>
        <div className="text-[13px] leading-[2.2] tracking-[0.07em]">
          <p>
            〒{SITE.postalCode} {SITE.address}
          </p>
          <p>
            Tel:{" "}
            <a href={SITE.telHref} className="text-brass-light hover:text-ivory">
              {SITE.tel}
            </a>
          </p>
          <p>
            {SITE.hours}　{SITE.closed}
          </p>
        </div>
        <p className="text-xs leading-[2.2] tracking-[0.06em] text-ivory/55">
          店主一人で営業しておりますため、ご予約・お問い合わせはお電話のみ承っております。営業中は電話に出られない場合がございますので、その際は時間をおいてお掛け直しください。
        </p>
      </div>
      <p className="mx-auto mt-11 max-w-[1120px] border-t border-brass/15 pt-[22px] text-[11px] tracking-[0.14em] text-ivory/40">
        © {SITE.name}
      </p>
    </footer>
  );
}
