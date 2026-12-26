# 김도용 CV

- 한국어 https://emelmusekor.github.io/CV/
- English https://emelmusekor.github.io/CV/en.html
- 대표 실적만 보기 https://emelmusekor.github.io/CV/?view=selected

## 고치는 법

1. `src/cv.mjs`에서 항목을 더하거나 고칩니다. 쓰는 법은 파일 맨 위에 있습니다. 강의는 `src/lectures.mjs`에, 심사·자문은 `src/service.mjs`에 한 줄씩 더합니다.
2. `node src/build.mjs --pdf`를 실행합니다. 한국어·영어 페이지와 PDF 네 개, 맨 위 연도표가 함께 바뀝니다.
3. 바뀐 파일을 모두 올립니다.

`index.html`과 `en.html`은 2번에서 새로 만들어지는 파일이라 직접 고치지 않습니다.

## 파일

- `src/cv.mjs` 이력서 내용(한국어·영어)
- `src/lectures.mjs` 강의 기록, `src/service.mjs` 심사·자문 기록
- `src/build.mjs` 페이지와 PDF를 만드는 프로그램
- `src/name.mjs`, `src/glyphs.json` 이름을 획순대로 쓰는 그림
- `styles.css`, `app.js` 화면 모양과 동작
- `img/` 책 표지, 수업용 프로그램 화면, 공유 그림
- `film/` 집필 중인 책 영상, 첫 화면, 한 장 그림, 작은 공책 그림. 책 목록과 장면 시각은 `src/cv.mjs`의 `film`
- `fonts/` 제목 글꼴(마루 부리, SIL Open Font License 1.1)
