# meerkat-stack — 웹 개발용 AI 문서 모음

[Claude Code](https://code.claude.com/docs)로 웹 서비스를 만들 때, AI가 **같은 방식으로 설명하고 같은 규칙으로 코드를 쓰도록** 알려 주는 문서 모음이다. 미어캣그램 프로젝트를 바탕으로 만들었고, 다른 웹 프로젝트에도 쓸 수 있다.

## 1. 무엇이 좋아지나

- 코드를 바꾸기 전에 **무엇을 왜 바꾸는지 설명**하고 확인을 받는다. (오타처럼 바꿀 내용이 정해진 작은 수정은 바로 고친다)
- 파일마다 다른 방식이 아니라 **정해 둔 규칙**대로 코드를 쓴다.
- 커밋 메시지, PR, 설계 문서를 **같은 양식**으로 만든다.

AI의 답이 항상 맞는 것은 아니다. 문서는 방향을 맞춰 줄 뿐이므로, 결과는 직접 읽고 실행해서 확인한다.

## 2. 어떤 작업에 강한가

**잘 맞는 작업**

- Spring Boot, MyBatis, Vue로 만드는, 로그인과 등록·조회·수정·삭제가 중심인 웹 서비스
- 설계 문서를 먼저 쓰고, 문서의 ID(기능, API, 화면, 테이블)를 기준으로 구현하는 작업
- 처음 배우는 사람이 설명을 읽고 승인하면서 따라가는 작업
- 코드 점검, 커밋, PR을 팀이 같은 양식으로 하는 작업

**약하거나 없는 것**

- React, JPA, Node, Python 등 다른 기술은 규칙이 없다. 공통 문서와 설계 문서만 쓸 수 있다.
- 배포와 테스트 작성 절차는 없다.

## 3. 프로젝트를 만드는 절차

백엔드, 프론트, 문서 Git Repository를 따로 두고 처음부터 만드는 순서다. 이미 코드가 있는 프로젝트는 2번(설치와 `CLAUDE.md`)을 하고 5번부터 시작하면 된다.

```mermaid
flowchart TD
  A["1. Git Repository와<br/>브랜치 만들기"] --> B["2. 설치하고<br/>CLAUDE.md 채우기"]
  B --> C["3. 설계 문서 쓰고 확정하기"]
  C --> D["4. 코드 Git Repository<br/>준비하기"]
  D --> E["5. 기능 하나 만들기<br/>구현, 실행, 점검, 커밋, PR"]
  E --> F{"다음에 할 일은?"}
  F -- "남은 기능이 있다" --> E
  F -- "요구가 바뀌었다" --> G["6. 문서 새 버전 만들기"]
  G --> E
  F -- "없다" --> H["완성"]
```

### 1. Git Repository와 브랜치 만들기

GitHub에 백엔드, 프론트, 문서 Git Repository를 만든다. 코드 Git Repository에는 기본 브랜치(`main` 또는 `master`)와 개발용 브랜치(`dev`)를 둔다.

### 2. 설치하고 CLAUDE.md 채우기

Git Repository마다 [설치](#5-설치)하고 [CLAUDE.md를 채운다](#6-처음에-할-일-claudemd-채우기). AI는 이 파일을 보고 어떤 프로젝트인지 안다.

### 3. 설계 문서 쓰고 확정하기 (문서 Git Repository)

요청하는 순서는 다음과 같다. 요구가 막연할 때만 질의서부터 시작한다.

(질의서) → 정책서 → 요구사항 명세서 → 아키텍처 → ERD → API → 화면 설계 → 화면 시안 → 플로우차트 → 확정

작은 프로젝트라면 요구사항 명세서, ERD, API만 써도 된다. 요청 예는 [설계 문서](#설계-문서)에 있다.

### 4. 코드 Git Repository 준비하기

프로젝트를 만든 다음 아래 두 가지를 한다.

1. **문서 Git Repository를 연결한다.** [문서 Git Repository 연결](#문서-git-repository-연결)을 따른다.
2. **DB 테이블을 만든다.** "ERD를 보고 테이블 생성 SQL을 만들어 줘"라고 요청하고, SQL을 읽은 뒤 직접 실행한다.

### 5. 기능 하나 만들기

한 번에 하나씩 만든다. 작업 브랜치 → "FN-AUTH-001 구현해 줘"(문서가 없으면 만들 내용을 설명) → 실행해서 확인 → "코드 점검해 줘" → "커밋해 줘" → "PR 올려 줘" 순서다. 자세한 설명은 [개발](#개발)에 있다.

### 6. 요구가 바뀌면

코드부터 고치지 않는다. 문서 Git Repository에서 "변경 요청 질의서 만들어 줘"로 시작해 답하고, 영향받는 문서의 새 버전을 확정한 뒤 구현한다.

## 4. 구성

```text
common/                      어떤 프로젝트에나 넣는다
  CLAUDE.md                  내 프로젝트를 소개하는 양식
  .claude/rules/common/      AI가 일하는 방식
  .claude/skills/            작업 절차 (커밋, PR, 구현, 코드 점검)
stacks/                      쓰는 기술만 골라 넣는다
  java/                      Java 규칙
  spring/                    Spring Boot 구조, 응답, 웹 보안 규칙
  mybatis/                   MyBatis 규칙
  spring-security/           접근 제어와 토큰 규칙
  vue/                       Vue, Pinia, Vue Router 규칙
  docs/                      설계 문서 스킬과 점검 에이전트
examples/meerkatgram/        CLAUDE.md를 채운 예시
bin/meerkat-stack.mjs        위의 문서를 내 프로젝트에 넣는 설치 명령
```

각 용어의 뜻은 다음과 같다.

- **CLAUDE.md**: AI가 대화를 시작할 때 읽는 프로젝트 소개서
- **rules(규칙)**: 코드를 쓸 때 따르는 규칙. 파일 위에 `paths`가 있으면 해당하는 파일을 다룰 때만 읽고, 없으면 항상 읽는다.
- **skills(스킬)**: "커밋해줘"처럼 특정 일을 요청했을 때 따르는 절차
- **agents(에이전트)**: 따로 일을 맡아 결과만 알려 주는 보조 AI

## 5. 설치

### 준비

- Claude Code를 설치하고 로그인한다.
- Node.js(18.3 이상)와 git이 있어야 한다.
- **백엔드, 프론트, 문서 Git Repository를 따로 만드는 것**을 전제로 한다. 터미널을 Git Repository 폴더에서 열고 Git Repository마다 한 번씩 실행한다.

`--allow-git=root`는 Git Repository에서 바로 받는 것을 허용하는 선택이다. npm 12부터는 이것이 없으면 설치가 막힌다.

### 공통 문서만 설치

```bash
npx --allow-git=root github:ByungjooPark/meerkat-stack
```

설치할지 물으면 `y`를 누른다. 작업 방식 규칙, 커밋·PR·구현·코드 점검 스킬, `CLAUDE.md` 양식이 들어간다.

### 공통 문서와 규칙(rules) 설치

설치할 수 있는 것은 다음과 같다. 쓰는 것만 적는다.

- `java`: Java 문법과 코드 모양
- `spring`: Spring Boot 구조, 요청과 응답, 입력과 비밀값
- `mybatis`: 매퍼, SQL, 엔티티
- `spring-security`: 접근 제어, 비밀번호, 토큰과 쿠키(JWT)
- `vue`: Vue, Pinia, Vue Router
- `docs`: 설계 문서 스킬(정책서부터 플로우차트까지)과 점검 에이전트

`spring`, `mybatis`, `spring-security`를 고르면 `java`는 함께 들어간다.

백엔드 Git Repository:

```bash
npx --allow-git=root github:ByungjooPark/meerkat-stack java spring mybatis spring-security
```

프론트 Git Repository:

```bash
npx --allow-git=root github:ByungjooPark/meerkat-stack vue
```

문서 Git Repository:

```bash
npx --allow-git=root github:ByungjooPark/meerkat-stack docs
```

한 Git Repository에서 모두 할 때는 `java spring mybatis spring-security docs vue`처럼 함께 적는다.

### 규칙만 추가 설치

설치할 수 있는 것: `java`, `spring`, `mybatis`, `spring-security`, `vue`, `docs`

공통 문서를 이미 넣었고 더할 때는 `add`를 붙인다.

```bash
npx --allow-git=root github:ByungjooPark/meerkat-stack add vue
```

### 미어캣그램이면

`--example meerkatgram`을 붙이면 `CLAUDE.md`를 빈 양식 대신 **그 Git Repository에 맞는** 미어캣그램 예시로 받는다. 설치한 뒤 `<...>`로 남은 경로를 내 것으로 바꾼다.

백엔드 Git Repository:

```bash
npx --allow-git=root github:ByungjooPark/meerkat-stack java spring mybatis spring-security --example meerkatgram
```

프론트 Git Repository:

```bash
npx --allow-git=root github:ByungjooPark/meerkat-stack vue --example meerkatgram
```

문서 Git Repository:

```bash
npx --allow-git=root github:ByungjooPark/meerkat-stack docs --example meerkatgram
```

### 문서 Git Repository 연결

백엔드와 프론트 Git Repository의 AI가 설계 문서를 읽으려면 두 가지가 필요하다.

1. `CLAUDE.md`의 "문서 위치"에 문서 Git Repository의 `docs/` 경로를 적는다.
2. `claude`를 실행할 때 문서 폴더를 연결한다. 실행 중이면 `/add-dir`를 입력한다.

```bash
claude --add-dir ../my-project-doc
```

### 이미 파일이 있을 때

- 내용이 다른 파일은 **덮어쓰지 않고** 이름을 알려 준다.
- `--force`를 붙이면 `.meerkat-stack-backup/`에 백업한 뒤 덮어쓴다. 내가 고친 규칙도 덮어쓰므로, 필요한 부분은 백업에서 다시 옮긴다.
- `CLAUDE.md`는 `--force`와 `--example`을 함께 붙인 때만 덮어쓴다.

문서의 새 판을 받을 때는 설치할 때의 명령에 `--force`를 붙인다. 새 판에서 없어진 파일은 지워지지 않는다.

```bash
npx --allow-git=root github:ByungjooPark/meerkat-stack java spring mybatis spring-security --force
```

### 명령을 쓸 수 없을 때: 내려받아 복사

GitHub의 `Code` → `Download ZIP`으로 받아 압축을 풀고, 그 폴더에서 복사한다. `내프로젝트`는 내 Git Repository 폴더의 경로다. 복사는 **있는 파일을 덮어쓰므로** `CLAUDE.md`와 `.claude/`가 있으면 먼저 백업한다. `.claude`처럼 점(`.`)으로 시작하는 폴더는 파일 탐색기에서 숨겨 보일 수 있다.

직접 복사할 때는 `java`가 자동으로 들어가지 않는다. 모든 Git Repository에 `common`을 먼저 넣고, 그 Git Repository에 필요한 것을 더한다.

macOS, Linux, WSL, Git Bash (백엔드 Git Repository 예):

```bash
cp -r common/. 내프로젝트/
cp -r stacks/java/. 내프로젝트/
cp -r stacks/spring/. 내프로젝트/
cp -r stacks/mybatis/. 내프로젝트/
cp -r stacks/spring-security/. 내프로젝트/
cp examples/meerkatgram/backend.md 내프로젝트/CLAUDE.md
```

Windows PowerShell (프론트 Git Repository 예):

```powershell
robocopy common 내프로젝트 /E
robocopy stacks\vue 내프로젝트 /E
copy examples\meerkatgram\client.md 내프로젝트\CLAUDE.md
```

문서 Git Repository는 `stacks/docs`와 `examples/meerkatgram/docs.md`를 쓴다. 마지막 줄은 미어캣그램일 때만 실행한다.

### 설치 확인

프로젝트 폴더에서 `claude`를 실행하고 확인한다.

- `/skills`: 스킬 목록에 `git-commit`, `impl-flow` 등이 보인다. 문서 Git Repository에는 `req-spec`, `api-doc` 등도 보인다.
- `/context`: 읽어 들인 `CLAUDE.md`와 규칙 파일을 볼 수 있다. `paths`가 있는 규칙은 해당 파일을 다룬 뒤에 읽힌다.
- "이 프로젝트의 작업 방식을 요약해 줘"라고 물어본다.

## 6. 처음에 할 일: CLAUDE.md 채우기

AI는 내 프로젝트를 모른다. `CLAUDE.md`의 `<...>`를 채운다. 직접 쓰기 어려우면 이렇게 요청하고, 결과를 읽고 고친다.

> 이 프로젝트의 코드를 읽고 CLAUDE.md의 빈칸을 채워 줘. 확실하지 않은 것은 채우지 말고 나에게 물어봐.

특히 **"이 프로젝트의 결정"** 에 팀이 정한 것을 적는다. 여기에 적은 것은 규칙 파일보다 우선한다.

## 7. 사용 방법

평소처럼 한국어로 요청하면 AI가 맞는 스킬을 골라 쓴다. `/impl-flow`처럼 스킬 이름을 직접 입력해도 된다.

### 개발

| 하고 싶은 일 | 요청 예 | 스킬 |
|---|---|---|
| 기능 만들기, 버그 고치기, 구조 바꾸기 | "로그인 기능 만들어 줘" | `impl-flow` |
| 코드 점검 | "코드 점검해 줘" | `code-check` |
| 커밋 | "커밋해 줘" | `git-commit` |
| PR 만들기 | "PR 올려 줘" | `git-pr` |

하루의 흐름은 보통 이렇다.

1. 개발용 브랜치(예: `dev`)에서 작업 브랜치(예: `feat/login`)를 만든다.
2. 기능을 요청한다. AI가 무엇을 왜 바꿀지 설명하면 읽고, 모르는 것은 되묻고, 괜찮으면 승인한다.
3. 실행해서 확인한다.
4. "코드 점검해 줘"라고 요청하고, 고칠 것을 골라 고친다.
5. "커밋해 줘", "PR 올려 줘"라고 요청한다.
6. PR의 **대상 브랜치가 맞는지 확인**하고, 머지는 직접 한다.

```bash
git switch dev && git pull && git switch -c feat/login
```

코드 점검에서 지적이 많으면(4개 이상) 결과를 `review_<번호>.md` 파일로 준다. 항목마다 **답변** 칸에 쓰고 "답변했어"라고 알리면, 고치기로 한 것만 고친다. 이 파일은 요청하지 않으면 커밋하지 않는다.

### 설계 문서

**문서 Git Repository**에서 요청한다. 문서를 먼저 쓰면 AI가 그 문서를 기준으로 구현한다. 문서가 없어도 구현은 할 수 있고, 이때는 만들 내용을 확인받고 진행한다.

| 순서 | 문서 | 요청 예 | 스킬 |
|---|---|---|---|
| 0 | 요구 정리(요구가 막연할 때) | "질의서 먼저 만들어 줘" | `req-questions` |
| 1 | 정책서 | "회원 정책 정리해 줘" | `policy-doc` |
| 2 | 요구사항 명세서 | "요구사항 명세서 작성해 줘" | `req-spec` |
| 3 | 아키텍처 설계서 | "아키텍처 설계서 작성해 줘" | `arch-doc` |
| 4 | ERD 설계서 | "ERD 설계해 줘" | `erd-doc` |
| 5 | API 설계서 | "API 설계해 줘" | `api-doc` |
| 6 | 화면 설계서 | "화면 설계해 줘" | `screen-doc` |
| 7 | 화면 시안 | "로그인 화면 시안 만들어 줘" | `screen-prototype` |
| 8 | 플로우차트 | "로그인 기능 플로우차트 만들어 줘" | `flow-doc` |
| 확정 | 버전을 붙여 확정 | "정책서 확정해 줘" | `doc-release` |

- 문서는 `docs/` 아래에 생긴다. 작성 중인 초안은 `docs/<문서>/_work/<버전>/`에 있다.
- AI가 묻는 것은 `review.md`의 **답변** 칸에 쓰고 "답변했어"라고 알린다.
- 작은 연습 과제에는 전부 쓰지 않아도 된다. 2번, 4번, 5번부터 해 보는 것을 권한다.

### 플로우차트

문서 Git Repository에서 만든다. 코드를 쓰기 전에 흐름을 그림으로 먼저 보면 따라가기 쉽다. 기능마다 **전체 길**(사용자 → 클라이언트 → 서버 → DB), **프론트엔드 흐름도**, **백엔드 흐름도**를 만든다.

- API 설계와 화면 설계 뒤에 만드는 것을 권한다. 설계 문서가 없으면 기능을 설명하면 된다.
- 구현한 뒤에 코드 Git Repository를 `/add-dir`로 연결하고 "플로우차트를 코드와 대조해 줘"라고 요청해 맞춘다.
- 원본은 `docs/07-flowchart/07-flowchart.md`다. **HTML로 만들어 브라우저에서 본다.** AI가 만들어 주며, 직접 만들 때는 아래 명령을 쓴다. Node.js와 인터넷이 필요하다.

```bash
node .claude/skills/flow-doc/scripts/build-html.mjs docs/07-flowchart/07-flowchart.md
```

- 선이 겹치거나 글자가 이상하게 끊기면 어느 그림인지 알려 주고 고쳐 달라고 한다.

### 문서 점검

확정하기 전에 점검을 맡길 수 있다. 점검도 사용량을 쓴다.

- "req-spec-checker로 명세서를 점검해 줘"
- "design-doc-checker로 설계서를 점검해 줘"

## 8. 내 방식에 맞게 바꾸기

문서는 모두 글이다. 열어서 고치면 다음 대화부터 반영된다.

| 바꾸고 싶은 것 | 고칠 파일 |
|---|---|
| AI가 설명하고 확인받는 정도, 말투 | `.claude/rules/common/work-style.md` |
| 팀의 결정(응답 형식, 삭제 방식 등) | `CLAUDE.md` |
| 코드 작성 규칙 | `.claude/rules/` |
| 커밋 메시지와 PR 형식 | `.claude/skills/git-commit`, `git-pr` |

기본 설정은 커밋과 PR에 AI 서명(`Co-Authored-By` 등)을 넣지 않는다. 넣고 싶으면 두 스킬의 해당 줄을 지운다.

## 9. 주의할 점

- `.env`, 비밀번호, 토큰을 대화에 붙여 넣지 않는다.
- AI가 제안한 명령은 무엇을 하는지 읽고 실행한다. 특히 삭제, DB 변경, `git push`.
- 이해하지 못한 코드는 승인하기 전에 "이 부분을 설명해 줘"라고 묻는다.
- 규칙이 적용되지 않는 것 같으면 `/context`로 읽혔는지 확인한다.
