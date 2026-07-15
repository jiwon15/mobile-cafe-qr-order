# Mobile Cafe QR Order

QR로 접속하는 모바일 카페 음료 주문 데모입니다.

## 실행

```powershell
python -m http.server 8000 --bind 0.0.0.0
```

PC에서 QR 페이지를 엽니다.

```text
http://127.0.0.1:8000/qr.html
```

휴대폰은 PC와 같은 Wi-Fi에 연결한 뒤 QR을 스캔하면 메뉴 화면으로 이동합니다.

QR 페이지는 현재 접속한 도메인을 자동으로 QR에 넣습니다. 로컬에서 직접 메뉴를 열려면:

```text
http://172.31.98.189:8000/
```
