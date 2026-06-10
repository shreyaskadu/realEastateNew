"use client";

import { usePathname, useRouter } from "next/navigation";

export default function LanguageSwitcher() {
  const pathname = usePathname();
  const router = useRouter();

  const switchLang = (lang: string) => {
    const segments = pathname.split("/");
    segments[1] = lang; // replace lang
    router.push(segments.join("/"));
  };

  return (
    <div>
      <button onClick={() => switchLang("en")}>EN</button>
      <button onClick={() => switchLang("ar")}>AR</button>
    </div>
  );
}