/* ============================================================
   고수동굴 현장 노트 — 구글 시트 연결 설정
   ------------------------------------------------------------
   구글 스프레드시트의 각 탭을 [파일 → 공유 → 웹에 게시]에서
   형식 '쉼표로 구분된 값(.csv)'으로 게시한 뒤, 그 주소를
   아래 따옴표 안에 붙여넣고 저장하세요.

   ※ 주소가 비어 있으면 default_data.js에 들어 있는
      내장 기본 데이터로 동작합니다. (인터넷 없이도 표시됨)
   ※ 주소를 넣으면 앱을 열 때마다 시트의 최신 내용을
      자동으로 불러와 화면을 갱신합니다.

   주소 예시(형식 참고용, 실제 주소를 붙여넣으세요):
   https://docs.google.com/spreadsheets/d/e/2PACX-..../pub?gid=0&single=true&output=csv

   탭마다 gid가 다르므로, 각 탭에서 '웹에 게시'한 CSV 주소를
   그대로 붙여넣으면 됩니다. 자세한 순서는
   "배포_및_시트연결_가이드.md"를 보세요.
   ============================================================ */

window.GOSU_CONFIG = {
  // 1) FAQ 탭 → CSV 주소
  FAQ: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQoH8xtiLo9DqLGM9br53_-xGCyKUHINre-eiLuvrbxwE1eNU33VtIllxBPvX0T-4i58iw_iA_RdYVx/pub?gid=530168794&single=true&output=csv",

  // 2) 스크립트 탭 → CSV 주소 (검표소 한·영 스크립트 12항목)
  SCRIPT: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQoH8xtiLo9DqLGM9br53_-xGCyKUHINre-eiLuvrbxwE1eNU33VtIllxBPvX0T-4i58iw_iA_RdYVx/pub?gid=915048301&single=true&output=csv",

  // 3) 도감 탭 → CSV 주소 (동굴 생성물·생물)
  CATALOG: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQoH8xtiLo9DqLGM9br53_-xGCyKUHINre-eiLuvrbxwE1eNU33VtIllxBPvX0T-4i58iw_iA_RdYVx/pub?gid=896139095&single=true&output=csv",

  // 4) 하루의흐름 탭 → CSV 주소 (개관~마감 체크리스트)
  FLOW: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQoH8xtiLo9DqLGM9br53_-xGCyKUHINre-eiLuvrbxwE1eNU33VtIllxBPvX0T-4i58iw_iA_RdYVx/pub?gid=1740888990&single=true&output=csv",

  // 5) 공지 탭 → CSV 주소 (비어 있으면 상단 공지 배너가 숨겨집니다)
  NOTICE: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQoH8xtiLo9DqLGM9br53_-xGCyKUHINre-eiLuvrbxwE1eNU33VtIllxBPvX0T-4i58iw_iA_RdYVx/pub?gid=1547331841&single=true&output=csv",

  // 6) 리뷰 탭 → CSV 주소 (익명 리뷰 모음 — 번호·리뷰내용만)
  REVIEW: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQoH8xtiLo9DqLGM9br53_-xGCyKUHINre-eiLuvrbxwE1eNU33VtIllxBPvX0T-4i58iw_iA_RdYVx/pub?gid=1266433015&single=true&output=csv"
};
