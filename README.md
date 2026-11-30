# 청약 요약 · 청년

LH·SH 공공임대 공고를 청년이 신청 가능한 항목만 골라 정리한 설치형 웹앱(PWA).

## 구조
- `index.html` : 첫 화면 (LH / SH 탭, 연·월 달력과 월별 건수, 지금 접수 중 공고)
- `month.html?y=YYYY&m=M` : 월별 화면 (그 달 요약 숫자와 공고 목록)
- `my.html` : 내 신청 화면 (이 기기에 저장한 신청 완료 공고만, 기록이 없으면 첫 화면으로 돌아감)
- `GUIDE.md` : 공고 요약을 만들고 추가하는 지침
- `notices.json` : 공고 목록. 새 공고는 여기에 한 줄 추가
- `notices/<기관>-<공고일>-<이름>/index.html` : 공고별 요약 페이지 (이미지 내장, 파일 하나)
- `manifest.webmanifest`, `sw.js`, `icons/` : 앱 설치·오프라인용

## 새 공고 추가
1. `notices/` 아래에 폴더를 만들고 요약 HTML을 `index.html`로 넣는다.
2. `notices.json`에 항목 추가 (`agency`는 `LH` 또는 `SH`).
3. `sw.js`의 `V` 값을 올린다(예: `cheongyak-v2`) → 설치된 앱이 새 내용으로 갱신.

## 배포 (GitHub Pages)
저장소 Settings → Pages → Branch `main` / `/ (root)` 저장. 몇 분 뒤 `https://<계정>.github.io/<저장소>/` 로 열린다.

모든 페이지에 검색엔진 수집 거부(`noindex`) 태그가 들어 있다. 새 공고 페이지에도 넣을 것.

요약은 참고용이며 최종 자격·일정은 공고문 원문 기준.
