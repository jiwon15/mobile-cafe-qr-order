# Google Sheets 주문 저장 설정

이 프로젝트는 Google Sheets + Apps Script 웹앱으로 전체 주문내역을 저장합니다.

## 1. 주문 시트

주문 시트:

```text
https://docs.google.com/spreadsheets/d/1lDMhY3bLF9Onx5MErPNJCohW8OEyxG6sIVlI7CSygEk/edit
```

탭 이름은 `Orders`입니다.

## 2. Apps Script 배포

아래 두 방법 중 하나만 하면 됩니다. 지금처럼 Apps Script 프로젝트를 이미 열었다면
`방법 B`로 진행하세요.

### 방법 A. 시트에서 Apps Script 열기

1. 위 Google Sheet를 엽니다.
2. `확장 프로그램 > Apps Script`를 엽니다.
3. `google-apps-script/Code.gs` 내용을 붙여넣습니다.
4. `배포 > 새 배포`를 선택합니다.
5. 유형은 `웹 앱`으로 선택합니다.
6. 실행 권한은 `나`, 액세스 권한은 `모든 사용자`로 설정합니다.
7. 배포 후 발급되는 Web app URL을 복사합니다.

### 방법 B. 이미 열린 Apps Script 프로젝트 사용

1. Apps Script 편집 화면에서 왼쪽 `파일` 목록의 `Code.gs`를 엽니다.
   - `Code.gs`가 없으면 왼쪽 위 `+` 또는 `파일 추가`로 스크립트 파일을 만듭니다.
2. `google-apps-script/Code.gs` 내용을 전부 붙여넣습니다.
3. 상단 `저장` 아이콘을 누릅니다.
4. 함수 선택 드롭다운에서 `authorize`를 선택하고 `실행`을 누른 뒤 권한을 승인합니다.
5. 상단 `배포 > 새 배포`를 선택합니다.
6. 유형은 `웹 앱`으로 선택합니다.
7. 실행 권한은 `나`, 액세스 권한은 `모든 사용자`로 설정합니다.
   - `모든 사용자`가 보이지 않으면 `Google 계정이 있는 모든 사용자`로 선택하세요.
8. `배포`를 누른 뒤 권한 승인 화면에서 본인 Google 계정으로 승인합니다.
9. 발급되는 `/exec`로 끝나는 Web app URL을 복사합니다.

주의: `https://script.google.com/home/projects/.../edit` 주소는 편집 주소라서 앱에
연결할 수 없습니다. 반드시 배포 후 나오는 `https://script.google.com/macros/s/.../exec`
주소가 필요합니다.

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
