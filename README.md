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

휴대폰 모바일 데이터에서도 위 QR 화면을 열어 스캔하면 주문 화면으로 접속할 수 있습니다.

## 기능

- `qr.html`에서 현재 도메인 기준 메뉴 접속 QR 생성
- 모바일 메뉴, 카테고리 필터, 장바구니, 수량 변경
- 주문 접수번호 자동 발급
- 주문 완료 시 접수번호와 주문내역 표시
- 접수번호로 주문내역과 합계 확인
- GitHub Pages 정적 배포 지원

## 실행

```powershell
npm start
```

PC에서 QR 페이지를 엽니다.

```text
http://127.0.0.1:3000/qr.html
```

휴대폰은 PC와 같은 Wi-Fi에 연결한 뒤 QR을 스캔하면 메뉴 화면으로 이동합니다.

포트를 바꾸려면:

```powershell
$env:PORT=4173; npm start
```

QR 페이지는 현재 접속한 도메인을 자동으로 QR에 넣습니다. 로컬에서 직접 메뉴를 열려면:

```text
http://127.0.0.1:3000/
```

## 빌드

```powershell
npm install
npm run build
```

빌드 결과는 `dist/`에 생성됩니다.

## GitHub Pages 배포

`main` 브랜치에 push하면 `.github/workflows/deploy-pages.yml` 워크플로가 자동으로 실행되어 GitHub Pages에 배포됩니다.
