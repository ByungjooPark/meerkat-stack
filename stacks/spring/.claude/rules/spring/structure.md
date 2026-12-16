---
paths:
  - "**/*.java"
---

# Spring 구조 규칙

기준: Java 21 / Spring Boot

이미 다른 구조를 쓰는 프로젝트에서는 그 구조를 따른다.

## 패키지

- 최상위 패키지 아래를 `domain`(업무 기능)과 `global`(여러 도메인이 함께 쓰는 기능)로 나눈다.
- `domain/<도메인>`에는 필요한 것만 만든다: `controller`, `service`, `mapper`, `entity`, `request`, `response`.
- `global/<기능>`은 `error`, `security`, `response`처럼 **기능 이름**으로 나눈다.
- `domain`은 `global`을 사용할 수 있지만, `global`은 `domain`을 사용하지 않는다.
- 설정 클래스는 그 설정을 담당하는 기능 패키지의 `config`에 둔다. 이름은 `XxxConfiguration`, `XxxProperties`로 짓는다.

## 계층의 책임

- 컨트롤러: 요청 매핑, 입력 검증(`@Valid`), 접근 제어 선언, 서비스 호출, 응답 반환. 업무 규칙을 두지 않는다.
- 서비스: 업무 규칙과 트랜잭션. 데이터를 바꾸는 메서드는 `@Transactional(rollbackFor = Exception.class)`를 선언한다.
- 서비스끼리 서로 호출해 순환 참조가 생기지 않게, 의존 방향을 한쪽으로 둔다.

## 의존성 주입

- 생성자 주입만 쓴다. 필드 주입(`@Autowired` 필드)을 쓰지 않는다.
- 주입받는 필드는 `private final`로 선언한다.
- Lombok을 쓰면, 의존성만 대입하는 생성자는 `@RequiredArgsConstructor`로 만든다. 생성자 안에 로직이 있거나 상위 클래스 생성자를 호출할 때만 직접 쓴다.

## 요청과 응답

- 요청과 응답은 `record`로 쓰고 이름은 `XxxRequestDTO`, `XxxResponseDTO`다.
- 엔티티를 응답으로 직접 반환하지 않는다. 변환은 응답 DTO의 정적 메서드 `from(...)`으로 한다.

## 응답과 예외

- 모든 API의 응답 구조를 통일한다.
- 에러 코드는 한 곳(enum)에서 관리한다.
- 예외를 응답으로 바꾸는 일은 `@RestControllerAdvice` 한 곳에서 한다. 컨트롤러에서 예외를 잡아 응답을 만들지 않는다. 필터에서 난 오류는 필터에서 같은 형식으로 응답한다.
- API를 추가하거나 에러가 늘면 API 문서도 함께 고친다.
