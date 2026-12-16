// 플로우차트 Markdown을 브라우저로 보는 HTML 한 파일로 만든다.
//   node build-html.mjs docs/07-flowchart/07-flowchart.md   →  같은 폴더의 07-flowchart.html
// 설치할 것은 없다. 만든 HTML은 marked와 Mermaid를 인터넷(CDN)에서 읽는다.
import { readFileSync, writeFileSync } from 'node:fs';
import { basename } from 'node:path';

const MARKED = 'https://cdn.jsdelivr.net/npm/marked@16.4.2/lib/marked.umd.js';
const MERMAID = 'https://cdn.jsdelivr.net/npm/mermaid@12.4.0/dist/mermaid.min.js';

// 그림에서 `class c4 err`처럼 이름만 쓰면 되도록 색을 여기서 정한다
const STYLES = {
  user: 'fill:#1f2937,stroke:#111827,color:#ffffff',
  req: 'fill:#dbeafe,stroke:#2563eb,color:#1e3a8a',
  ok: 'fill:#dcfce7,stroke:#16a34a,color:#14532d',
  err: 'fill:#fee2e2,stroke:#dc2626,color:#7f1d1d',
};

const input = process.argv[2];
if (!input || !input.endsWith('.md')) {
  console.error('사용법: node build-html.mjs <파일.md>');
  process.exit(1);
}

const markdown = readFileSync(input, 'utf8').replace(/\r\n/g, '\n');
const output = input.replace(/\.md$/, '.html');
const title = (markdown.match(/^# (.+)$/m)?.[1] ?? basename(input, '.md'))
  .replace(/&/g, '&amp;').replace(/</g, '&lt;');
// </script>로 끊기지 않게 `<`를 바꿔 넣는다
const data = (value) => JSON.stringify(value).replace(/</g, '\\u003c');

const html = `<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<style>
  body { margin: 0; font-family: "Pretendard", "Noto Sans KR", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif; line-height: 1.6; color: #111827; }
  .page { display: flex; gap: 32px; align-items: flex-start; padding: 24px; }
  nav { position: sticky; top: 24px; flex: 0 0 200px; max-height: calc(100vh - 48px); overflow: auto; font-size: 14px; }
  nav a { display: block; color: #374151; text-decoration: none; padding: 2px 0; }
  nav a.sub { padding-left: 14px; color: #6b7280; }
  main { flex: 1; min-width: 0; max-width: 1100px; }
  h2 { margin-top: 48px; border-bottom: 1px solid #d1d5db; padding-bottom: 6px; }
  code { background: #f3f4f6; padding: 1px 4px; border-radius: 4px; }
  figure { margin: 16px 0; overflow-x: auto; }
  .failed { color: #b91c1c; white-space: pre-wrap; }
  @media (max-width: 800px) { .page { display: block; } nav { position: static; max-height: 240px; } }
</style>
</head>
<body>
<div class="page">
  <nav id="toc"></nav>
  <main id="content">불러오는 중... (인터넷 연결이 필요합니다)</main>
</div>
<script src="${MARKED}"></script>
<script src="${MERMAID}"></script>
<script>
const markdown = ${data(markdown)};
const styles = ${data(STYLES)};
const content = document.getElementById('content');
content.innerHTML = marked.parse(markdown);

// 목차
document.querySelectorAll('#content h2, #content h3').forEach((heading, index) => {
  heading.id = 'h' + index;
  const link = document.createElement('a');
  link.href = '#h' + index;
  link.textContent = heading.textContent;
  if (heading.tagName === 'H3') link.className = 'sub';
  document.getElementById('toc').append(link);
});

mermaid.initialize({
  startOnLoad: false, theme: 'neutral', securityLevel: 'strict',
  themeVariables: { fontSize: '14px' },
  flowchart: { nodeSpacing: 36, rankSpacing: 34, padding: 8, wrappingWidth: 220 },
  // 칸 나눈 그림: 칸을 넘는 화살표도 순서에 넣어 위에서 아래로 시간이 흐르게 함
  swimlane: { ignoreCrossLaneEdges: false, optimizeRanksByCrossings: true },
});

(async () => {
  const blocks = [...document.querySelectorAll('code.language-mermaid')];
  let failed = 0;
  for (const [index, block] of blocks.entries()) {
    let source = block.textContent;
    if (/^\\s*(flowchart|swimlane-beta)\\b/.test(source)) {
      for (const [name, style] of Object.entries(styles)) {
        if (!new RegExp('classDef ' + name + '\\\\b').test(source)) source += '\\n  classDef ' + name + ' ' + style;
      }
    }
    const figure = document.createElement('figure');
    block.parentElement.replaceWith(figure);
    try {
      const { svg } = await mermaid.render('diagram' + index, source);
      figure.innerHTML = svg;
      // 글자를 읽을 수 있게 원래 크기의 75%보다 작게 줄이지 않고, 넘치면 좌우로 스크롤
      const image = figure.querySelector('svg');
      image.style.minWidth = Math.round(image.viewBox.baseVal.width * 0.75) + 'px';
    } catch (error) {
      failed += 1;
      figure.className = 'failed';
      figure.textContent = '그림을 그리지 못했습니다 (' + (index + 1) + '번째 그림)\\n' + error.message;
    }
  }
  document.body.dataset.done = blocks.length + '/' + failed;
})();
</script>
</body>
</html>
`;

writeFileSync(output, html);
console.log(`${output} (그림 ${(markdown.match(/^```mermaid$/gm) ?? []).length}개)`);
