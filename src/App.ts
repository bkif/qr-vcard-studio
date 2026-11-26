import { buildQrMatrix, renderQrSvg } from "./core/qrEncoder";

export function mountApp(root: HTMLElement): void {
  root.innerHTML = `
    <div style="padding:24px;max-width:480px;margin:0 auto;text-align:center;">
      <h1 style="margin:0 0 12px;font-size:20px;">QR vCard Studio</h1>
      <input id="payload" value="https://github.com/bkif" style="width:100%;padding:8px;background:#0f172a;color:#fff;border:1px solid #334155;border-radius:6px;">
      <div id="qr-out" style="margin-top:16px;display:inline-block;background:#0f172a;padding:16px;border-radius:12px;"></div>
    </div>
  `;

  const input = root.querySelector<HTMLInputElement>("#payload")!;
  const out = root.querySelector<HTMLElement>("#qr-out")!;
  const update = () => { out.innerHTML = renderQrSvg(buildQrMatrix(input.value)); };
  input.addEventListener("input", update);
  update();
}
