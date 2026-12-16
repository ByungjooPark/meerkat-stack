---
paths:
  - "**/*.java"
---

# Java 코딩 규칙

기준: Java 21

## 이름

- 클래스·인터페이스·record·enum은 `PascalCase`, 메서드·필드·변수는 `camelCase`, 상수는 `SCREAMING_SNAKE_CASE`로 쓴다.
- 패키지는 모두 소문자로 쓴다.
- 파일 하나에 최상위 public 타입 하나만 둔다.

## 의존성 주입

- 생성자 주입만 쓴다. 필드 주입(`@Autowired` 필드)을 쓰지 않는다.
- 주입받는 필드는 `private final`로 선언한다.
- Lombok을 쓰면, 의존성만 대입하는 생성자는 `@RequiredArgsConstructor`로 만든다. 생성자 안에 로직이 있거나 상위 클래스 생성자를 호출할 때만 직접 쓴다.

## 불변성

- DTO와 값 객체는 `record`로 쓴다.
- 필드는 바꿀 필요가 없으면 `final`로 선언한다. (엔티티는 아래 "엔티티"를 따른다.)
- 컬렉션을 밖으로 내보낼 때는 `List.copyOf()` 같은 복사본을 돌려준다.

## 엔티티 (MyBatis)

- `@Setter`를 두지 않는다. 읽기는 `@Getter`를 쓴다.
- 조회 결과와 생성한 키(`useGeneratedKeys`)는 MyBatis가 필드에 채운다. 그래서 필드는 `final`로 선언하지 않는다.
- 생성자를 따로 만들면 MyBatis가 쓸 기본 생성자(`@NoArgsConstructor(access = AccessLevel.PROTECTED)`)를 함께 둔다.
- 새 객체는 팩토리 메서드(`create`)나 생성자로 만든다.
- 상태 변경은 의도가 드러나는 메서드로 한다. (예: `changeRefreshToken`) 쓰지 않는 수정 메서드는 미리 만들지 않는다.

## 멤버 순서

- 상수, 필드, 생성자, public 메서드, 그 밖의 메서드 순으로 둔다.
- `private` 도우미 메서드는 호출하는 메서드 가까이에 둘 수 있다.

## Optional

- 결과가 없을 수 있는 조회 메서드는 `Optional<T>`를 반환한다.
- `map`, `orElseThrow`로 처리한다. 존재 확인 없이 `get()`을 부르지 않는다.
- `Optional`을 필드나 매개변수 타입으로 쓰지 않는다.

## 스트림

- 변환에 쓰고, 한 흐름은 서너 단계로 짧게 유지한다.
- 스트림 안에서 바깥 상태를 바꾸지 않는다. 로직이 복잡하면 반복문을 쓴다.

## 예외

- 업무 오류는 검사하지 않는 예외(`RuntimeException` 계열)로 표현한다.
- 최상위 처리기가 아닌 곳에서 `catch (Exception e)`로 넓게 잡지 않는다. 외부 라이브러리의 예외를 업무 예외로 바꾸는 곳은 허용한다.
- 예외를 잡고 아무것도 하지 않는 빈 `catch`를 두지 않는다.
- 예외 메시지에는 원인을 찾을 수 있는 값(대상 식별자 등)을 담는다. 비밀값과 개인정보는 담지 않는다.

## 최신 문법

읽기 쉬워질 때 쓴다.

- `record`, `instanceof` 패턴 매칭, 화살표 `switch` 식
- 여러 줄 문자열(텍스트 블록)
- 닫힌 타입 계층에는 `sealed`와 `switch` 패턴 매칭
