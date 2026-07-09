import Image from "next/image";
import { SITE } from "@/lib/site";

const NAV = [
  { href: "#story", label: "店主について" },
  { href: "#kodawari", label: "こだわり" },
  { href: "#cuisine", label: "お料理" },
  { href: "#tennai", label: "店内" },
  { href: "#gallery", label: "ギャラリー" },
  { href: "#access", label: "アクセス" },
];

export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-brass/30 bg-[rgba(30,23,18,0.82)] backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-7 py-3.5">
        <a href="#home" aria-label="くすたろう ホーム" className="flex items-center gap-3.5">
          <span className="inline-flex rounded-full bg-washi p-1.5">
            <Image
              src="/images/logo.jpg"
              alt="くすたろうのロゴ"
              width={34}
              height={33}
              className="h-auto w-[34px] mix-blend-multiply"
            />
          </span>
          <span className="font-mincho text-[21px] tracking-[0.22em] text-ivory">
            くすたろう
          </span>
        </a>
        <nav
          aria-label="メインナビゲーション"
          className="ml-auto flex items-center gap-6"
        >
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hidden text-[12.5px] tracking-[0.18em] text-ivory/85 transition-colors hover:text-brass-light md:inline"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#reserve"
            className="border border-brass px-5 py-2 text-[12.5px] tracking-[0.16em] text-ivory transition-colors hover:border-bordeaux hover:bg-bordeaux"
          >
            ご予約
          </a>
        </nav>
      </div>
    </header>
  );
}

export function MobileCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-[60] border-t border-brass/30 bg-[rgba(28,22,17,0.96)] px-3 pb-[calc(10px+env(safe-area-inset-bottom))] pt-2.5 backdrop-blur md:hidden">
      <a
        href={SITE.telHref}
        className="flex items-center justify-center gap-2.5 bg-bordeaux p-3.5 text-[15px] tracking-[0.14em] text-washi"
      >
        電話で予約する　{SITE.tel}
      </a>
    </div>
  );
}
