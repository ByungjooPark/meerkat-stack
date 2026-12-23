# CLAUDE.md — 미어캣그램 문서

`common/`의 `CLAUDE.md` 양식을 미어캣그램 문서 Git Repository에 맞게 채운 예시다. AI가 일하는 방식은 `.claude/rules/common/work-style.md`에 있다.

## 프로젝트

- 사진 게시글을 올리고 댓글과 좋아요를 남기는 학습용 서비스.
- 이 Git Repository: 문서. 설계 문서만 두고 코드는 없다.
- 백엔드: Java 21, Spring Boot 4.1, Spring Security, JWT(jjwt), MyBatis, MySQL, MinIO, Lombok, springdoc
- 클라이언트: Vue 3(JavaScript), Pinia 3, Vue Router 4, Axios, Vite
- 문서 위치: `docs/`
- 다른 Git Repository: <백엔드 경로>, <클라이언트 경로> (코드와 대조할 때 `/add-dir`로 연결한다)
- 만들지 않는 것: 소셜 로그인, 회원 탈퇴, 게시글 통계, 배포

## 이 프로젝트의 결정

설계 문서를 쓸 때 이대로 쓴다. 코드와 대조해 다르면 고치기 전에 묻는다.

### 응답과 오류

- 응답 구조는 `code`, `message`, `payload`다. 성공은 `00`, `SUCCESS`이고 생성도 HTTP 200이다.
- 에러 코드 구간: 인증 `E01`~`E09`, 자원 `E10`~`E19`, 입력 `E20`~`E29`, 파일 `E30`~`E39`, 경로 `E50`~`E59`, DB `E80`, 시스템 `E99`.
- 오류 응답은 `message`에 에러 코드 이름을 담고 `payload`는 `null`이다. 입력 오류의 항목별 안내는 담지 않는다.
- API 경로는 지금 정한 것(`/api/auth/login`, `/api/auth/reissue-token` 등)을 바꾸지 않는다.

### 인증

- 접근 권한은 API마다 정한다(없음, 로그인, 관리자 `SUPER`).
- 작성자 본인이 아니면 `FORBIDDEN_ERROR`다. 비로그인 전용 API(회원가입, 프로필 업로드)에 로그인한 채 요청하면 `ALREADY_LOGGED_IN_ERROR`다.
- 접근 토큰을 보내면 모든 요청에서 검사한다. 검사를 건너뛰는 경로는 없다.
- 접근 토큰 30분, 리프레시 토큰 7일. 리프레시 토큰은 DB에 저장하고 `HttpOnly` 쿠키(경로는 재발급 API)로 보낸다.

### 데이터

- 삭제는 `deleted_at`을 채우는 논리 삭제다.
- `users.is_withdraw`는 탈퇴 상태, `users.deleted_at`은 레코드 관리용이다. 섞어 쓰지 않는다.
- 일시는 초 단위(`DATETIME`)다.

### 학습용으로 단순하게 한 것

- 업로드 파일은 확장자만 확인한다. 실제 서비스라면 파일 내용도 확인해야 한다.
