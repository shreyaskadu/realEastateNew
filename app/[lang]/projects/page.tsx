import { use } from "react";
import { getText } from "@/lib/translations/getText";

export default function Projects({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = use(params);
  const t = getText(lang);

  return (
    <div className="page">
      <h1>{t.projects.title}</h1>
      <p>{t.projects.desc}</p>

      <div className="grid">
        {t.projects.items.map((item: string) => (
          <div className="card" key={item}>
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}