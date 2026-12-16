---
paths:
  - "**/*.vue"
  - "**/stores/**"
  - "**/router/**"
  - "**/composables/**"
---

# Vue 패턴 규칙

기준: Vue 3.5 / Pinia 3 / Vue Router 4

## 폴더 구조

이미 다른 구조를 쓰는 프로젝트에서는 그 구조를 따른다.

```text
src/
  api/           # API 호출 함수
  assets/        # 이미지, 글꼴 등
  components/    # 여러 화면이 함께 쓰는 컴포넌트
  composables/   # 재사용하는 Composition API 로직
  constants/     # 여러 파일이 함께 쓰는 상수
  layouts/       # 화면 틀 (필요할 때만)
  pages/         # 라우트에 연결되는 화면 컴포넌트
  router/        # 라우터 설정
  stores/        # Pinia 스토어
  types/         # 타입 정의 (TypeScript 프로젝트만)
  utils/         # 순수 함수
  App.vue
```

- 화면 설계서가 있으면 화면 ID 하나에 `pages/`의 컴포넌트 하나를 대응시킨다.

## 컴포저블

- 재사용하는 로직은 `useXxx` 컴포저블로 뽑는다.
- 생명주기 훅이나 `provide`/`inject`를 쓰는 컴포저블은 컴포넌트의 `setup` 안에서 바로 호출한다. 조건문 안이나 나중에 호출하지 않는다.
- 입력은 ref, getter, 값 어느 것이든 받을 수 있게 `toValue`로 풀어 쓴다.

## Pinia

- 여러 화면이나 컴포넌트가 함께 쓰는 상태를 스토어에 둔다. 한 컴포넌트에서만 보이고 닫히는 상태는 컴포넌트에 둔다.
- 서버에서 받은 데이터를 스토어에서 관리할지는 프로젝트에서 정하고 한 방식으로 통일한다.
- 스토어는 기능 단위로 만든다. 화면마다 만들지 않는다. (예: 주문 목록·상세·작성 화면이 `useOrderStore` 하나를 쓴다)
- setup 스토어 형태로 쓴다. `ref`가 상태, `computed`가 getter, 함수가 동작이다.
- API를 호출하는 위치(스토어의 동작 또는 컴포넌트)를 한 방식으로 통일하고, 호출마다 진행 중, 성공, 실패를 처리한다.
- 컴포넌트에서 상태와 getter는 `storeToRefs`로 꺼내고, 동작은 스토어에서 바로 구조 분해한다.
- setup 스토어에는 초기화 기능이 없으므로 필요하면 직접 만든다.
- 인증 토큰을 `localStorage`에 그대로 저장하지 않는다.

## 라우터

- 화면이 많아 처음 로딩이 느리면 화면 컴포넌트를 동적 `import()`로 지연 로딩한다.
- 로그인이 필요한 화면은 라우트의 `meta.requiresAuth`로 표시하고, 전역 `beforeEach`에서 확인한다.
- 주소의 매개변수를 지켜볼 때는 `route` 전체가 아니라 `() => route.params.id`처럼 필요한 값만 본다.

## 컴포넌트 사이의 데이터

- 부모와 자식 사이는 props와 emits로 주고받는다.
- 여러 단계에 걸쳐 내려 주는 값은 `provide`/`inject`를 쓴다. 값을 바꾸는 것은 제공한 쪽만 하고, 받는 쪽에는 읽기 전용 값과 변경 함수를 준다.
