import QRCode from "qrcode";

export async function drawQrCode(canvas, text) {
  await QRCode.toCanvas(canvas, text, {
    errorCorrectionLevel: "M",
    margin: 4,
    scale: 8,
    width: 330,
    color: {
      dark: "#111111",
      light: "#ffffff"
    }
  });
}
