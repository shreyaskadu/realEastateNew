import { getText } from "@/lib/translations/getText";
export default async function Contact({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
 const { lang } = await params;
 const t = getText(lang);

  return (
    <div className="page">
      <h1>{t.contact.title}</h1>
      <p>{t.contact.desc}</p>

      <form className="form">
        <input placeholder="Name" />
        <input placeholder="Email" />
        <textarea placeholder="Message" />
        <button>Send</button>
      </form>
    </div>
  );
}