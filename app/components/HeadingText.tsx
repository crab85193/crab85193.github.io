// Prefer breaks around names and short phrases, without inserting spaces into the copy.
const phrases = [
  "バックエンドエンジニア", "として入社（現職）", "外部顧問・外部講師",
  "としての活動を終了", "研究助手", "勤務を終了", "プライマリークラス",
  "琉球大学", "工学部工学科", "知能情報コース", "量子情報物理実験ユニット",
  "沖縄科学技術大学院大学", "沖縄県立", "美来工科高等学校", "チャンピオンシップ大会",
  "ネットワーク基礎", "2講座修了", "Cyber Security 修了", "Web×IoT メイカーズチャレンジ PLUS", "沖縄大会 出場",
];
const pattern = new RegExp(
  `(${phrases.map((phrase) => RegExp.escape(phrase)).join("|")})`,
  "g",
);

export default function HeadingText({ children }: { children: string }) {
  return children.split(pattern).map((part, i) =>
    i % 2 ? (
      <span className="phrase" key={i}>
        {part}
      </span>
    ) : part,
  );
}
