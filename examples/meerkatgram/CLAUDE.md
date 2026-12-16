# CLAUDE.md — 미어캣그램

`common/`의 `CLAUDE.md` 양식을 미어캣그램에 맞게 채운 예시다. AI가 일하는 방식은 `.claude/rules/common/work-style.md`에 있다.

## 프로젝트

- 사진 게시글을 올리고 댓글과 좋아요를 남기는 학습용 서비스.
- 백엔드: Java 21, Spring Boot 4.1, Spring Security, JWT(jjwt), MyBatis, MySQL, MinIO, Lombok, springdoc
- 클라이언트: Vue 3(JavaScript), Pinia 3, Vue Router 4, Axios, Vite
- 문서 위치: `docs/`
- 만들지 않는 것: 소셜 로그인, 회원 탈퇴, 게시글 통계, 배포

## 브랜치

- 기본 브랜치: `master`
- PR 대상(개발용 통합) 브랜치: `dev`
- 작업 브랜치 이름: `feat/기능이름` (예: `feat/login`)

## 실행과 확인

- 백엔드 컴파일: `./gradlew compileJava` / 실행: `./gradlew bootRun` (환경 값은 `application.yaml`의 `${...}` 키를 실행 설정에 넣는다)
- 클라이언트: `npm run dev`, `npm run build`
- 테스트 코드는 작성하지 않는다. 빌드하고 실행해서 확인한다.
- `src/main/resources/db/`의 SQL(스키마, 샘플 데이터)은 직접 실행한다.

## 이 프로젝트의 결정

여기에 적은 것은 `.claude/rules/`의 일반 원칙보다 우선한다. 아직 만들지 않은 부분은 이대로 만들고, 이미 만든 코드가 이와 다르면 바꾸기 전에 묻는다.

### 백엔드 구조

- 최상위 패키지는 `com.meerkatgram.v1`, 그 아래는 `domain`(`auth`, `file`, `post`, `user`)과 `global`이다.
- 게시글에 딸린 댓글과 좋아요는 `post` 도메인에 둔다. 서비스끼리 호출하지 않는다.

### 응답과 오류

- 응답은 `GlobalResponseDTO(code, message, payload)`다. 성공은 `00`, `SUCCESS`이고 생성도 HTTP 200이다.
- 업무 예외는 `BusinessException` 하나만 쓴다: `new BusinessException(CustomErrorCode.XXX, "로그용 문장")`. 예외 클래스를 늘리지 않는다.
- 에러 코드는 `CustomErrorCode`에서 관리한다. 인증 `E01`~`E09`, 자원 `E10`~`E19`, 입력 `E20`~`E29`, 파일 `E30`~`E39`, 경로 `E50`~`E59`, DB `E80`, 시스템 `E99`.
- 오류 응답은 `message`에 에러 코드 이름을 담고 `payload`는 `null`이다. 입력 오류의 항목별 안내는 담지 않는다.
- API 경로는 지금 정한 것(`/api/auth/login`, `/api/auth/reissue-token` 등)을 바꾸지 않는다.

### 인증

- 보안 필터 체인은 `permitAll`이고, 접근 제어는 컨트롤러 메서드의 `@PreAuthorize`로 한다(`isAuthenticated()`, `hasRole('SUPER')`).
- 작성자 본인이 아니면 `FORBIDDEN_ERROR`다. 비로그인 전용 API(회원가입, 프로필 업로드)에 로그인한 채 요청하면 `ALREADY_LOGGED_IN_ERROR`다.
- `JwtAuthenticationFilter`는 빈으로 등록하지 않고 `SecurityConfiguration`에서 생성한다.
- 필터는 모든 요청의 접근 토큰을 검사한다. 검사를 건너뛰는 경로를 두지 않는다.
- 접근 토큰 30분, 리프레시 토큰 7일. 리프레시 토큰은 DB에 저장하고 `HttpOnly` 쿠키(경로는 재발급 API)로 보낸다.

### 데이터

- 삭제는 `deleted_at`을 채우는 논리 삭제다. 삭제한 행까지 보는 조회는 이름에 `WithDeleted`를 붙인다.
- `users.is_withdraw`는 탈퇴 상태, `users.deleted_at`은 레코드 관리용이다. 섞어 쓰지 않는다.
- 일시는 초 단위(`DATETIME`)이고 SQL의 `NOW()`로 채운다.

### 학습용으로 단순하게 한 것

- 업로드 파일은 확장자만 확인한다. 실제 서비스라면 파일 내용도 확인해야 한다.
- 개발 설정의 SQL 파라미터 로그에 토큰과 비밀번호 해시가 남는 것은 허용한다. 운영에서는 debug 로그를 켜지 않는다.

### 클라이언트

- 폴더는 `api`, `components`, `constants`, `pages`, `router`, `stores`, `utils`다.
- 컴포저블을 쓰지 않는다. 공통 로직은 `utils/`의 함수로 두고, 버튼은 `style.css`의 클래스를 쓴다.
- 서버에서 받은 데이터도 Pinia 스토어에서 관리하고, API 호출은 스토어의 동작에서 한다. 요청은 `api/myAxios.js`를 거친다.
- 재발급 요청에는 `Authorization` 헤더를 붙이지 않는다(리프레시 토큰 쿠키만 보낸다). 만료된 접근 토큰이 붙으면 서버 필터가 `E04`로 막아 재발급이 실패한다.
- 라우트의 `meta`에 `requiresAuth`, `isGuestOnly`를 둔다. 화면 지연 로딩은 쓰지 않는다.
- ESLint와 Prettier는 쓰지 않는다.
