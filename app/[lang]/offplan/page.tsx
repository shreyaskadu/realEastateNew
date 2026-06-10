import { getText } from "@/lib/translations/getText";

export default async function Offplan({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
 const { lang } = await params;
 const t = getText(lang);
  return (
    <div>
      <h1>{t.offplan.title}</h1>
      <p>{t.offplan.desc}</p>

      <ul>
        {t.offplan.points.map((point: string) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
    </div>
  );
}