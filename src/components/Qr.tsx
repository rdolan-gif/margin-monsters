import { useEffect, useMemo, useRef, useState } from 'react';
import qrcode from 'qrcode-generator';

/** A QR code drawn as SVG, in ink on paper. */
export function QrCode({ text, size = 200 }: { text: string; size?: number }) {
  const cells = useMemo(() => {
    const qr = qrcode(0, 'M');
    qr.addData(text);
    qr.make();
    const n = qr.getModuleCount();
    const out: string[] = [];
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (qr.isDark(y, x)) out.push(`M${x},${y}h1v1h-1z`);
    return { n, d: out.join('') };
  }, [text]);
  return (
    <svg viewBox={`-2 -2 ${cells.n + 4} ${cells.n + 4}`} width={size} height={size} className="rounded-lg border-[3px] border-ink bg-white" shapeRendering="crispEdges">
      <path d={cells.d} fill="#1d1a2b" />
    </svg>
  );
}

/** Camera QR scanner. The decoder is only downloaded when it's first opened. */
export function QrScanner({ onCode, onClose }: { onCode: (text: string) => void; onClose: () => void }) {
  const video = useRef<HTMLVideoElement>(null);
  const [error, setError] = useState('');
  useEffect(() => {
    let stream: MediaStream | null = null;
    let raf = 0;
    let stop = false;
    (async () => {
      try {
        const { default: jsQR } = await import('jsqr');
        stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
        const v = video.current!;
        v.srcObject = stream;
        await v.play();
        const cv = document.createElement('canvas');
        const ctx = cv.getContext('2d', { willReadFrequently: true })!;
        const tick = () => {
          if (stop) return;
          if (v.videoWidth) {
            cv.width = v.videoWidth;
            cv.height = v.videoHeight;
            ctx.drawImage(v, 0, 0);
            const found = jsQR(ctx.getImageData(0, 0, cv.width, cv.height).data, cv.width, cv.height);
            if (found?.data) {
              navigator.vibrate?.(40);
              onCode(found.data);
              return;
            }
          }
          raf = requestAnimationFrame(tick);
        };
        tick();
      } catch {
        setError("Couldn't open the camera. Allow camera access, or just type the code instead.");
      }
    })();
    return () => {
      stop = true;
      cancelAnimationFrame(raf);
      stream?.getTracks().forEach((t) => t.stop());
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div className="fixed inset-0 z-[80] flex flex-col items-center justify-center gap-4 bg-[#1d1a2b]/90 p-6">
      <div className="marker text-2xl text-white">Point at the other phone's code</div>
      {error ? (
        <div className="note max-w-[300px] p-4 text-center text-lg">{error}</div>
      ) : (
        <div className="relative overflow-hidden rounded-2xl border-[4px] border-white">
          <video ref={video} className="h-[min(70vw,320px)] w-[min(70vw,320px)] object-cover" playsInline muted />
          <div className="absolute inset-[15%] rounded-xl border-[3px] border-dashed border-[#fff35c]" />
        </div>
      )}
      <button className="btn" onClick={onClose}>
        Cancel
      </button>
    </div>
  );
}
