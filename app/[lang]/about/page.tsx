export default function About({
  params,
}: {
  params: { lang: string };
}) {
  return (
    <div>
      <h1>
        {params.lang === "ar" ? "من نحن" : "About Us"}
      </h1>
    </div>
  );
}