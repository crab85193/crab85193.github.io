import "./globals.css";
export const viewport = { themeColor: "#141414" };
export const metadata = {
  icons: { icon: "/images/crab.jpg" },
  title: "Crab Anderson | Full-Stack Engineer",
  description:
    "沖縄を拠点に活動するフルスタックエンジニア、Crab Andersonの経歴と開発プロジェクト。",
  alternates: { canonical: "https://crab-anderson.com/" },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
