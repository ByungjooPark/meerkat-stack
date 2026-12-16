# CLAUDE.md — 미어캣그램 클라이언트

`common/`의 `CLAUDE.md` 양식을 미어캣그램 클라이언트 Git Repository에 맞게 채운 예시다. AI가 일하는 방식은 `.claude/rules/common/work-style.md`에 있다.

## 프로젝트

- 사진 게시글을 올리고 댓글과 좋아요를 남기는 학습용 서비스.
- 이 Git Repository: 프론트
- 클라이언트: Vue 3(JavaScript), Pinia 3, Vue Router 4, Axios, Vite
- 문서 위치: <문서 Git Repository의 docs 경로. 예: ../meerkatgram-doc/docs> (내 컴퓨터의 경로로 바꾼다)
- 만들지 않는 것: 소셜 로그인, 회원 탈퇴, 게시글 통계, 배포

## 브랜치

- 기본 브랜치: `master`
- PR 대상(개발용 통합) 브랜치: `dev`
- 작업 브랜치 이름: `feat/기능이름` (예: `feat/login`)

## 실행과 확인

- 클라이언트: `npm run dev`, `npm run build`
- 테스트 코드는 작성하지 않는다. 빌드하고 실행해서 확인한다.

## 이 프로젝트의 결정

여기에 적은 것은 `.claude/rules/`의 일반 원칙보다 우선한다. 아직 만들지 않은 부분은 이대로 만들고, 이미 만든 코드가 이와 다르면 바꾸기 전에 묻는다.

### 클라이언트

- 폴더는 `api`, `components`, `constants`, `pages`, `router`, `stores`, `utils`다.
- 컴포저블을 쓰지 않는다. 공통 로직은 `utils/`의 함수로 두고, 버튼은 `style.css`의 클래스를 쓴다.
- 서버에서 받은 데이터도 Pinia 스토어에서 관리하고, API 호출은 스토어의 동작에서 한다. 요청은 `api/myAxios.js`를 거친다.
- 재발급 요청에는 `Authorization` 헤더를 붙이지 않는다(리프레시 토큰 쿠키만 보낸다). 만료된 접근 토큰이 붙으면 서버 필터가 `E04`로 막아 재발급이 실패한다.
- 라우트의 `meta`에 `requiresAuth`, `isGuestOnly`를 둔다. 화면 지연 로딩은 쓰지 않는다.
- ESLint와 Prettier는 쓰지 않는다.

### 서버와의 약속

- 응답은 `GlobalResponseDTO(code, message, payload)`다. 성공은 `00`, `SUCCESS`이고 생성도 HTTP 200이다.
- 오류 응답은 `message`에 에러 코드 이름을 담고 `payload`는 `null`이다. 입력 오류의 항목별 안내는 담지 않는다.
- API 경로는 지금 정한 것(`/api/auth/login`, `/api/auth/reissue-token` 등)을 바꾸지 않는다.
- 접근 토큰 30분, 리프레시 토큰 7일. 리프레시 토큰은 DB에 저장하고 `HttpOnly` 쿠키(경로는 재발급 API)로 보낸다.
