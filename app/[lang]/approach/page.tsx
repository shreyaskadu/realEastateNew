import { getText } from "@/lib/translations/getText";
export default function Approach({ params }: any) {
  const { lang } = params;
  const t = getText(lang);

  return (
    <div className="page">
      <h1>{t.approach.title}</h1>

      <div className="steps">
        {t.approach.steps.map((s: string, i: number) => (
          <div key={i} className="step">
            <span>{i + 1}</span>
            <p>{s}</p>
          </div>
        ))}
      </div>
    </div>
  );
}