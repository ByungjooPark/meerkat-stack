#!/usr/bin/env node
// meerkat-stack의 AI 문서를 지금 폴더에 넣는다.
//   npx --allow-git=root github:ByungjooPark/meerkat-stack                  공통 문서
//   npx --allow-git=root github:ByungjooPark/meerkat-stack java spring vue   공통 문서와 규칙
//   npx --allow-git=root github:ByungjooPark/meerkat-stack add vue           규칙만 추가
import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, realpathSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

const COMMAND = 'npx --allow-git=root github:ByungjooPark/meerkat-stack';
const BACKUP = '.meerkat-stack-backup';
// Java 코드를 전제로 하므로 고르면 java 규칙도 함께 넣는다
const NEEDS_JAVA = ['spring', 'mybatis', 'spring-security'];
const source = join(dirname(fileURLToPath(import.meta.url)), '..');
const folders = (parent) => readdirSync(join(source, parent), { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name);
const stacks = folders('stacks');
const examples = folders('examples');

const help = `사용법: ${COMMAND} [add] [규칙...] [선택]

  (없음)             공통 문서를 넣습니다
  <규칙...>          공통 문서와 규칙을 넣습니다
  add <규칙...>      규칙만 넣습니다
  설치할 수 있는 규칙: ${stacks.join(', ')}

  --example <이름>   CLAUDE.md를 예시로 넣습니다 (${examples.join(', ')})
  --force            내용이 다른 파일을 백업한 뒤 덮어씁니다
  --for claude       대상 AI 도구 (지금은 claude만 지원합니다)
  --help             이 도움말`;

function fail(message) {
  console.error(`${message}\n\n${help}`);
  process.exit(1);
}

function files(folder) {
  return readdirSync(folder, { withFileTypes: true }).flatMap((entry) => {
    const path = join(folder, entry.name);
    return entry.isDirectory() ? files(path) : [path];
  });
}

// Windows의 git이 줄바꿈을 바꿔도 같은 파일로 본다
const read = (path) => readFileSync(path, 'utf8').replace(/\r\n/g, '\n');

function copy(from, to) {
  mkdirSync(dirname(to), { recursive: true });
  copyFileSync(from, to);
}

let args;
try {
  args = parseArgs({
    allowPositionals: true,
    options: {
      example: { type: 'string' },
      force: { type: 'boolean', default: false },
      for: { type: 'string', default: 'claude' },
      help: { type: 'boolean', default: false },
    },
  });
} catch (error) {
  fail(`알 수 없는 선택입니다: ${error.message}`);
}

const { values, positionals } = args;
if (values.help) {
  console.log(help);
  process.exit(0);
}
if (values.for !== 'claude') fail(`'${values.for}'용 문서는 아직 없습니다.`);
const rulesOnly = positionals[0] === 'add';
const requested = rulesOnly ? positionals.slice(1) : positionals;
const unknown = requested.filter((name) => !stacks.includes(name));
if (unknown.length) fail(`없는 규칙입니다: ${unknown.join(', ')}`);
if (rulesOnly && !requested.length) fail('add 뒤에 넣을 규칙을 적어 주세요.');
if (rulesOnly && values.example !== undefined) fail('add는 규칙만 넣습니다. --example은 add 없이 쓰세요.');
if (values.example !== undefined && !examples.includes(values.example)) fail(`없는 예시입니다: ${values.example}`);

const target = process.cwd();
// 홈 폴더에 넣으면 모든 프로젝트에 적용되는 개인 설정(~/.claude)이 되어 버린다
if (realpathSync(target) === realpathSync(homedir())) fail('홈 폴더에는 넣지 않습니다. 프로젝트 폴더로 이동한 뒤 실행하세요.');

const addJava = !requested.includes('java') && requested.some((name) => NEEDS_JAVA.includes(name));
const selected = addJava ? ['java', ...requested] : requested;

// 넣을 파일 목록: 지금 폴더 기준 경로 → 원본
const plan = new Map();
for (const folder of [...(rulesOnly ? [] : ['common']), ...selected.map((name) => join('stacks', name))]) {
  const base = join(source, folder);
  for (const file of files(base)) plan.set(relative(base, file), file);
}
if (values.example) plan.set('CLAUDE.md', join(source, 'examples', values.example, 'CLAUDE.md'));

const backup = join(target, BACKUP, new Date().toISOString().replace(/[:.]/g, '-'));
const added = [];
const same = [];
const kept = [];
const replaced = [];

for (const [name, from] of plan) {
  const to = join(target, name);
  if (!existsSync(to)) {
    copy(from, to);
    added.push(name);
  } else if (read(to) === read(from)) {
    same.push(name);
  } else if (!values.force || (name === 'CLAUDE.md' && !values.example)) {
    // CLAUDE.md는 직접 채우는 파일이라, 예시를 고른 때가 아니면 빈 양식으로 덮어쓰지 않는다
    kept.push(name);
  } else {
    // .bak을 붙여 백업이 규칙이나 스킬로 읽히지 않게 한다
    copy(to, join(backup, `${name}.bak`));
    writeFileSync(join(target, BACKUP, '.gitignore'), '*\n');
    copy(from, to);
    replaced.push(name);
  }
}

const list = (names) => names.map((name) => `  ${name}`).join('\n');

console.log(`설치 위치: ${target}`);
if (addJava) console.log('java 규칙도 함께 넣습니다.');
console.log(`새로 넣음 ${added.length}개, 이미 같음 ${same.length}개, 남김 ${kept.length}개, 덮어씀 ${replaced.length}개`);
if (replaced.length) console.log(`\n덮어쓴 파일 (전 내용은 ${relative(target, backup)}):\n${list(replaced)}`);
if (kept.length) {
  console.log(`\n내용이 달라 남긴 파일:\n${list(kept)}`);
  if (kept.some((name) => name !== 'CLAUDE.md') && !values.force) console.log('새 판으로 바꾸려면 --force를 붙이세요. 지금 내용은 백업합니다.');
  if (kept.includes('CLAUDE.md')) console.log('CLAUDE.md는 그대로 두었습니다. 양식을 새로 받으려면 파일 이름을 바꾸고 다시 실행하세요.');
}
if (!selected.length) console.log(`\n공통 문서만 넣었습니다. 규칙을 더하려면: ${COMMAND} add <규칙> (${stacks.join(', ')})`);
if (added.includes('CLAUDE.md') && !values.example) console.log('\n다음 할 일: CLAUDE.md의 <...> 빈칸을 채우세요.');
