---
paths:
  - "**/*.vue"
  - "**/src/**/*.css"
---

# Vue 코딩 규칙

기준: Vue 3.5

## 언어 (TypeScript인지 JavaScript인지)

- 프로젝트 루트에 `tsconfig.json`이 있으면 **TypeScript 프로젝트**, 없으면 **JavaScript 프로젝트**다. 한 프로젝트 안에서 둘을 섞지 않는다.

  | | TypeScript 프로젝트 | JavaScript 프로젝트 |
  |---|---|---|
  | 스크립트 블록 | `<script setup lang="ts">` | `<script setup>` |
  | props | `defineProps<{ id: number }>()` | `defineProps({ id: { type: Number, required: true } })` |
  | emits | `defineEmits<{ change: [id: number] }>()` | `defineEmits(['change'])` |
  | 타입 검사 | `vue-tsc` | 없음. props에 `type`과 `required`를 빠짐없이 적는다 |

## 파일 구조

- Composition API와 `<script setup>`만 쓴다. Options API로 새 코드를 쓰지 않는다.
- 블록 순서는 `<script setup>`, `<template>`, `<style scoped>`다. 파일 하나에 컴포넌트 하나만 둔다.
- 컴포넌트 파일 이름은 PascalCase(`OrderCard.vue`), 컴포저블은 `use`로 시작하는 camelCase(`useOrderTimer`)로 쓴다.
- ESLint와 Prettier를 함께 쓰면 ESLint의 서식 규칙을 끈다. 두 도구의 서식 규칙은 서로 충돌한다.

## CSS

- 속성마다 줄을 바꾼다. 속성이 하나여도 `선택자 {`, 속성, `}`를 각각 다른 줄에 쓴다. `.css` 파일과 `.vue`의 `<style>`에 모두 적용한다.

  ```css
  .msg-error {
    margin: 0;
    font-size: var(--font-size-small);
    color: var(--color-accent);
  }
  ```

## 반응성

- 상태는 `ref`를 기본으로 쓴다. 스크립트에서는 `.value`로 읽고 쓴다.
- `reactive`는 묶음으로 다루는 객체 상태에만 쓰고, 객체를 통째로 다시 대입하지 않는다.
- `reactive` 객체나 Pinia 스토어를 그냥 구조 분해하지 않는다. `toRefs`나 `storeToRefs`를 쓴다.

## computed와 watch

- `computed`는 값을 계산해 돌려주기만 한다. 안에서 상태를 바꾸거나 비동기 호출, DOM 접근을 하지 않는다.
- `watch`로 반응형 객체의 속성 하나를 볼 때는 getter를 넘긴다. (`watch(() => route.params.id, ...)`)

## 생명주기와 DOM

- 생명주기 훅(`onMounted` 등)은 `setup` 안에서 바로 등록한다. 조건문이나 비동기 호출 뒤에 등록하지 않는다.
- 타이머, 이벤트 리스너, 구독은 `onUnmounted`에서 정리한다.
- DOM을 읽거나 재는 것은 `await nextTick()` 뒤에 한다.

## 템플릿

- `v-for`에는 항상 `:key`를 준다. 값은 변하지 않는 고유한 원시값이어야 하고, 배열 인덱스나 객체를 쓰지 않는다.
- `v-if`와 `v-for`를 같은 요소에 쓰지 않는다. `<template v-for>`로 감싸거나 걸러 낸 목록을 미리 계산한다.
- 양방향 바인딩이 필요한 컴포넌트는 `defineModel`을 쓴다.
