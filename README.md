# 🧮 수학 공부방

초등학생이 **먼저 배우고, 문제를 풀어 보는** 수학 학습 웹페이지예요.
사칙연산, 약수와 배수, 분수를 단원별로 공부하고 연습할 수 있어요.

설치할 프로그램이나 외부 라이브러리가 없어요. HTML·CSS·JavaScript만으로 만들어서 브라우저만 있으면 열 수 있어요.

## 단원 구성

| 단원 | 배우기 | 문제풀이 |
|---|---|---|
| ➕➖✖️➗ 사칙연산 | [`calc-study.html`](calc-study.html)<br>받아올림·받아내림, 곱셈·나눗셈, 계산 순서와 괄호, 한 단계씩 풀어 보기 | [`calc-practice.html`](calc-practice.html)<br>20문제 · 괄호가 있는 식과 없는 식 |
| 🔢 약수와 배수 | [`divisor-study.html`](divisor-study.html)<br>약수와 배수, 공약수·최대공약수, 공배수·최소공배수, 나눗셈 사다리 | [`divisor-practice.html`](divisor-practice.html)<br>20문제 · 약수·배수 구하기 · 최대공약수·최소공배수 · 생활 속 문장제 |
| 🍕 분수 | [`fraction-study.html`](fraction-study.html)<br>분수의 뜻, 크기가 같은 분수, 약분과 통분, 분수의 덧셈과 뺄셈 | [`fraction-practice.html`](fraction-practice.html)<br>20문제 · 약분 · 크기가 같은 분수 · 분모가 같은/다른 분수의 덧셈과 뺄셈 |

### 문제풀이 기능

- 페이지를 열 때마다(새로고침할 때마다) **새 문제가 무작위로** 만들어져요.
- 맞힌 문제 수가 화면 위쪽에 표시돼요.
- 같은 문제를 **두 번 틀리면** "정답 보기"와 "풀이 보기" 버튼이 나타나요.
- 분수 답은 **기약분수**로 써요. 1보다 크면 가분수와 대분수 모두 정답으로 인정해요.

## 실행 방법

### 1. 내 컴퓨터에서 실행하기 (Windows)

`start.bat`을 더블클릭하면 돼요.

- 브라우저에서 `http://localhost:8080/`이 자동으로 열려요.
- 서버를 끄려면 검은 창에서 `Ctrl + C`를 누르거나 창을 닫아요.

PowerShell에서 직접 실행해도 돼요.

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\server.ps1
```

포트를 바꾸고 싶으면 `-Port`를 붙여요.

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\server.ps1 -Port 9000
```

> `server.ps1`은 Windows PowerShell에 기본으로 들어 있는 기능만 사용해요. 따로 설치할 것이 없어요.

### 2. 인터넷에 올리기 (무료)

정적 사이트라서 아래 서비스에 파일을 그대로 올리면 돼요.

- **Netlify Drop**: https://app.netlify.com/drop 에 폴더를 끌어다 놓기
- **GitHub Pages**: 공개 저장소에 파일을 올린 뒤 `Settings → Pages`에서 `main` 브랜치 / `(root)` 선택

`server.ps1`, `start.bat`, `.claude/` 폴더는 내 컴퓨터에서만 쓰는 파일이라 올리지 않아도 돼요.

## 파일 구조

```
mathStudy/
├─ index.html              첫 화면 (단원 선택)
├─ calc-study.html         사칙연산 배우기
├─ calc-practice.html      사칙연산 문제풀이
├─ divisor-study.html      약수·배수 배우기
├─ divisor-practice.html   약수·배수 문제풀이
├─ fraction-study.html     분수 배우기
├─ fraction-practice.html  분수 문제풀이
├─ common.css              모든 페이지 공통 스타일 (상단 메뉴, 분수 표기, 막대 그림 등)
├─ gen.js                  사칙연산 문제 만들기 (calc-*)
├─ frac.js                 분수 도우미: 최대공약수·최소공배수, 분수 표기, 막대 그림 (divisor-*, fraction-*)
├─ divmul.js               약수·배수 도우미: 약수·배수 구하기 등 (divisor-*, frac.js 함께 사용)
├─ server.ps1              로컬 확인용 간단한 웹 서버
└─ start.bat               서버 실행 + 브라우저 열기
```

## 수정할 때 참고

- 각 페이지의 고유 스타일은 그 HTML 파일의 `<style>` 안에 있고, 공통 스타일은 `common.css`에 있어요.
- `common.css`의 `.bar`는 **분수 막대 그림** 전용 클래스예요. 페이지 안의 메뉴나 상단 바에는 `.bar-nav`, `.bar-top`처럼 다른 이름을 써야 레이아웃이 깨지지 않아요.
- 새 페이지를 추가하면 모든 HTML 파일의 상단 메뉴(`<nav class="topnav">`)와 `index.html`의 카드에도 링크를 추가해요.
