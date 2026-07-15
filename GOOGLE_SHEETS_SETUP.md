# Google Sheets 주문 저장 설정

이 프로젝트는 Google Sheets + Apps Script 웹앱으로 전체 주문내역을 저장합니다.

## 1. 주문 시트

주문 시트:

```text
https://docs.google.com/spreadsheets/d/1lDMhY3bLF9Onx5MErPNJCohW8OEyxG6sIVlI7CSygEk/edit
```

탭 이름은 `Orders`입니다.

## 2. Apps Script 배포

1. 위 Google Sheet를 엽니다.
2. `확장 프로그램 > Apps Script`를 엽니다.
3. `google-apps-script/Code.gs` 내용을 붙여넣습니다.
4. `배포 > 새 배포`를 선택합니다.
5. 유형은 `웹 앱`으로 선택합니다.
6. 실행 권한은 `나`, 액세스 권한은 `모든 사용자`로 설정합니다.
7. 배포 후 발급되는 Web app URL을 복사합니다.

## 3. 앱에 URL 연결

`config.js`에서 아래 값을 Web app URL로 교체합니다.

```js
export const SHEET_WEB_APP_URL = "여기에 Web app URL";
```

그 다음 GitHub에 push하면 주문 저장과 매니저 화면 조회가 활성화됩니다.

## 4. 매니저 화면

```text
https://jiwon15.github.io/mobile-cafe-qr-order/manager.html
```
