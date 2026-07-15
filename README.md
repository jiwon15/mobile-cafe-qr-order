# Mobile Cafe QR Order

QR로 접속하는 모바일 카페 음료 주문 데모입니다. 고객은 QR을 스캔해 메뉴를 보고 음료를 주문할 수 있으며, 주문 후 발급된 접수번호로 주문 내역을 다시 확인할 수 있습니다.

## 배포 주소

메뉴 화면:

```text
https://jiwon15.github.io/mobile-cafe-qr-order/
```

QR 화면:

```text
https://jiwon15.github.io/mobile-cafe-qr-order/qr.html
```

매니저 화면:

```text
https://jiwon15.github.io/mobile-cafe-qr-order/manager.html
```

## 기능

- `qr.html`에서 메뉴 화면 접속 QR 생성
- 모바일 메뉴, 카테고리 필터, 장바구니, 수량 변경
- 주문 접수번호 자동 발급
- 주문 완료 시 접수번호와 주문내역 표시
- 접수번호로 주문내역과 합계 확인
- Google Sheets에 전체 주문내역 저장
- 매니저 전용 전체 주문내역 화면
- GitHub Pages 정적 배포 지원

## Google Sheets 주문 저장

주문 저장용 시트:

```text
https://docs.google.com/spreadsheets/d/1lDMhY3bLF9Onx5MErPNJCohW8OEyxG6sIVlI7CSygEk/edit
```

Apps Script 웹앱 설정 방법은 `GOOGLE_SHEETS_SETUP.md`를 참고하세요. Web app URL을 `config.js`의 `SHEET_WEB_APP_URL`에 넣으면 고객 주문이 시트에 저장되고 `manager.html`에서 전체 주문을 확인할 수 있습니다.

## 로컬 실행

```powershell
npm install
npm start
```

PC에서 QR 페이지를 엽니다.

```text
http://127.0.0.1:3000/qr.html
```

포트를 바꾸려면:

```powershell
$env:PORT=4173; npm start
```

## 빌드

```powershell
npm run build
```

빌드 결과는 `dist/`에 생성됩니다.

## GitHub Pages 배포

`main` 브랜치에 push하면 `.github/workflows/deploy-pages.yml` 워크플로가 자동으로 실행되어 GitHub Pages에 배포됩니다.
