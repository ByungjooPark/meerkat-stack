---
paths:
  - "**/*.java"
  - "**/mappers/**/*.xml"
---

# MyBatis 규칙

기준: Java 21 / MyBatis

## 매퍼

- 매퍼: 인터페이스에 `@Mapper`를 붙이고 SQL은 `resources/mappers`의 XML에 쓴다. 단건 조회는 `Optional`을 반환한다.

## SQL

- 값은 `#{}`로 바인딩한다. 사용자 입력에 `${}`를 쓰지 않는다.
- 삭제 방식(논리 삭제, 물리 삭제)을 정해 통일한다. 논리 삭제면 모든 조회와 삭제 SQL에 조건을 넣는다.
- 생성·수정 일시를 만드는 주체(DB 또는 애플리케이션)와 정밀도를 하나로 정한다.

## 엔티티

- `@Setter`를 두지 않는다. 읽기는 `@Getter`를 쓴다.
- 조회 결과와 생성한 키(`useGeneratedKeys`)는 MyBatis가 필드에 채운다. 그래서 필드는 `final`로 선언하지 않는다.
- 생성자를 따로 만들면 MyBatis가 쓸 기본 생성자(`@NoArgsConstructor(access = AccessLevel.PROTECTED)`)를 함께 둔다.
- 새 객체는 팩토리 메서드(`create`)나 생성자로 만든다.
- 상태 변경은 의도가 드러나는 메서드로 한다. (예: `changeRefreshToken`) 쓰지 않는 수정 메서드는 미리 만들지 않는다.
