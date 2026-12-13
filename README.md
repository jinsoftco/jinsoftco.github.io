# jinsoft.github.io
Jinsoft Homepage

빌드 과정 없는 정적 사이트입니다. `main` 브랜치에 푸시하면 GitHub Pages로 바로 배포됩니다.

## 구조

| 파일 | 내용 |
| --- | --- |
| `index.html` | 페이지 본문 (한국어 문구) |
| `js/main.js` | 영어 번역 문구, 언어 전환, 모바일 메뉴 |
| `css/style.css` | 스타일 (색상은 맨 위 `:root` 변수에서 변경) |
| `favicon.svg` | 브라우저 탭 아이콘 |
| `assets/` | 이미지 (제품 대표 이미지 등) |

## 문구 수정

- 한국어: `index.html`에서 `data-i18n` 속성이 붙은 요소의 텍스트를 수정합니다.
- 영어: `js/main.js`의 `translations.en`에서 같은 키의 값을 수정합니다.
- 제품을 추가할 때는 `index.html`의 `<article class="product">` 블록을 복사하고, 새 `data-i18n` 키를 정한 뒤 영어 번역도 추가하세요.

## 로컬에서 보기

`index.html`을 브라우저로 열면 됩니다.
