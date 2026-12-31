import { copyFileSync, mkdirSync, writeFileSync } from "node:fs";

// Hugo generated empty collection pages. The blog now has its own Pages site.
const blog = "https://crab-anderson.com/blog/";
const redirect = `<!doctype html>
<html lang="ja">
<meta charset="utf-8">
<meta name="robots" content="noindex">
<meta http-equiv="refresh" content="0;url=${blog}">
<link rel="canonical" href="${blog}">
<title>Crab Anderson | Blog</title>
<a href="${blog}">ブログへ移動する</a>
</html>
`;

for (const collection of ["blogs", "tags", "categories"]) {
  const dir = `out/${collection}`;
  mkdirSync(`${dir}/page/1`, { recursive: true });
  writeFileSync(`${dir}/index.html`, redirect);
  writeFileSync(`${dir}/page/1/index.html`, redirect);
  copyFileSync("out/index.xml", `${dir}/index.xml`);
}
copyFileSync("out/images/crab.jpg", "out/images/icon.jpg");
