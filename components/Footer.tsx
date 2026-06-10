export default function Footer({ lang }: { lang: string }) {
  return (
    <footer style={{ padding: "20px", background: "#111", color: "white" }}>
      {lang === "ar"
        ? "© جميع الحقوق محفوظة"
        : "© All rights reserved"}
    </footer>
  );
}