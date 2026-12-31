// Each row is a five-bit mask, from the leftmost pixel to the right.
const glyphs: Record<string, number[]> = {
  C: [15, 16, 16, 16, 16, 16, 15],
  r: [0, 0, 23, 24, 16, 16, 16],
  a: [0, 0, 14, 1, 15, 17, 15],
  b: [16, 16, 30, 17, 17, 17, 30],
  A: [14, 17, 17, 31, 17, 17, 17],
  n: [0, 0, 30, 17, 17, 17, 17],
  d: [1, 1, 15, 17, 17, 17, 15],
  e: [0, 0, 14, 17, 31, 16, 15],
  s: [0, 0, 15, 16, 14, 1, 30],
  o: [0, 0, 14, 17, 17, 17, 14],
  H: [17, 17, 17, 31, 17, 17, 17],
  l: [12, 4, 4, 4, 4, 4, 3],
  "!": [4, 4, 4, 4, 4, 0, 4],
  I: [31, 4, 4, 4, 4, 4, 31],
  "'": [4, 4, 8, 0, 0, 0, 0],
  m: [0, 0, 26, 21, 21, 21, 21],
  F: [31, 16, 16, 30, 16, 16, 16],
  u: [0, 0, 17, 17, 17, 17, 15],
  "-": [0, 0, 0, 31, 0, 0, 0],
  S: [15, 16, 16, 14, 1, 1, 30],
  t: [4, 4, 31, 4, 4, 4, 3],
  c: [0, 0, 15, 16, 16, 16, 15],
  k: [16, 16, 18, 20, 24, 20, 18],
  E: [31, 16, 16, 30, 16, 16, 31],
  g: [0, 0, 15, 17, 17, 17, 15, 1, 14],
  i: [4, 0, 12, 4, 4, 4, 14],
  " ": [0, 0, 0, 0, 0, 0, 0],
};
export function PixelText({ text }: { text: string }) {
  const rows = Array.from(text, (ch) => glyphs[ch]);
  if (rows.some((row) => !row)) return <>{text}</>;
  const width = rows.length * 6;
  const height = Math.max(...rows.map((r) => r.length));
  let path = "";
  rows.forEach((glyph, i) =>
    glyph.forEach((row, y) => {
      for (let x = 0; x < 5; x++)
        if (row & (16 >> x)) path += "M" + (i * 6 + x) + " " + y + "h1v1h-1Z";
    }),
  );
  return (
    <>
      <span>{text}</span>
      <svg
        aria-hidden="true"
        viewBox={`0 0 ${width} ${height}`}
        width={width * 2}
        height={height * 2}
      >
        <path d={path} />
      </svg>
    </>
  );
}
export const pixels = {
  walkingCrab: (
    <svg className="crab" viewBox="0 0 17 11" aria-hidden="true">
      <path d="M0 0H1V1H3V0H4V2H3V4H5V2H6V4H11V2H12V4H14V2H13V0H14V1H16V0H17V2H15V5H14V7H13V8H11V9H6V8H4V7H3V5H2V2H0Z" />
      <path
        className="feet"
        d="M1 6H4V7H1V8H0V7H1ZM2 8H5V9H3V10H1V9H2ZM5 9H7V10H5V11H4V10H5Z"
      />
      <g transform="translate(17 0) scale(-1 1)">
        <path
          className="feet"
          d="M1 6H4V7H1V8H0V7H1ZM2 8H5V9H3V10H1V9H2ZM5 9H7V10H5V11H4V10H5Z"
        />
      </g>
    </svg>
  ),
  crab: (
    <svg className="crab" viewBox="0 0 17 11" aria-hidden="true">
      <path d="M0 0h1v1h-1ZM1 0h1v1h-1ZM3 0h1v1h-1ZM13 0h1v1h-1ZM15 0h1v1h-1ZM16 0h1v1h-1ZM0 1h1v1h-1ZM1 1h1v1h-1ZM2 1h1v1h-1ZM3 1h1v1h-1ZM13 1h1v1h-1ZM14 1h1v1h-1ZM15 1h1v1h-1ZM16 1h1v1h-1ZM1 2h1v1h-1ZM2 2h1v1h-1ZM5 2h1v1h-1ZM11 2h1v1h-1ZM14 2h1v1h-1ZM15 2h1v1h-1ZM2 3h1v1h-1ZM5 3h1v1h-1ZM11 3h1v1h-1ZM14 3h1v1h-1ZM2 4h1v1h-1ZM3 4h1v1h-1ZM4 4h1v1h-1ZM5 4h1v1h-1ZM6 4h1v1h-1ZM7 4h1v1h-1ZM8 4h1v1h-1ZM9 4h1v1h-1ZM10 4h1v1h-1ZM11 4h1v1h-1ZM12 4h1v1h-1ZM13 4h1v1h-1ZM14 4h1v1h-1ZM3 5h1v1h-1ZM4 5h1v1h-1ZM5 5h1v1h-1ZM6 5h1v1h-1ZM7 5h1v1h-1ZM8 5h1v1h-1ZM9 5h1v1h-1ZM10 5h1v1h-1ZM11 5h1v1h-1ZM12 5h1v1h-1ZM13 5h1v1h-1ZM1 6h1v1h-1ZM2 6h1v1h-1ZM3 6h1v1h-1ZM4 6h1v1h-1ZM5 6h1v1h-1ZM6 6h1v1h-1ZM7 6h1v1h-1ZM8 6h1v1h-1ZM9 6h1v1h-1ZM10 6h1v1h-1ZM11 6h1v1h-1ZM12 6h1v1h-1ZM13 6h1v1h-1ZM14 6h1v1h-1ZM15 6h1v1h-1ZM0 7h1v1h-1ZM3 7h1v1h-1ZM4 7h1v1h-1ZM5 7h1v1h-1ZM6 7h1v1h-1ZM7 7h1v1h-1ZM8 7h1v1h-1ZM9 7h1v1h-1ZM10 7h1v1h-1ZM11 7h1v1h-1ZM12 7h1v1h-1ZM13 7h1v1h-1ZM16 7h1v1h-1ZM1 8h1v1h-1ZM2 8h1v1h-1ZM4 8h1v1h-1ZM5 8h1v1h-1ZM6 8h1v1h-1ZM7 8h1v1h-1ZM8 8h1v1h-1ZM9 8h1v1h-1ZM10 8h1v1h-1ZM11 8h1v1h-1ZM12 8h1v1h-1ZM14 8h1v1h-1ZM15 8h1v1h-1ZM0 9h1v1h-1ZM3 9h1v1h-1ZM13 9h1v1h-1ZM16 9h1v1h-1ZM2 10h1v1h-1ZM14 10h1v1h-1Z" />
    </svg>
  ),
  folder: (
    <svg aria-hidden="true" viewBox="0 0 24 20">
      <path d="M2 3h7v2h12v2h2v11H1V3Zm1 5v8h18V8Z" fillRule="evenodd" />
      <path d="M3 4h5v2H3zm1 5h16v6H4z" />
    </svg>
  ),
  screen: (
    <svg aria-hidden="true" viewBox="0 0 24 20">
      <path
        d="M2 1h20v14H2zm2 2v9h16V3ZM9 15h6v2h4v2H5v-2h4Z"
        fillRule="evenodd"
      />
      <path d="M6 5h2v1h2v2H8v1H6V8h1V6H6zm5 4h5v1h-5z" />
    </svg>
  ),
  disk: (
    <svg aria-hidden="true" viewBox="0 0 24 20">
      <path d="M3 1h17l2 2v16H3Zm3 1v6h11V2Zm0 9v7h13v-7Z" fillRule="evenodd" />
      <path d="M13 2h3v5h-3zM7 12h11v1H7zm0 3h8v1H7z" />
    </svg>
  ),
  letter: (
    <svg aria-hidden="true" viewBox="0 0 24 20">
      <path
        d="M1 3h22v15H1Zm2 2 9 7 9-7h-3l-6 5-6-5ZM3 8v8h18V8l-9 7Z"
        fillRule="evenodd"
      />
    </svg>
  ),
};
