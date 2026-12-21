export type SaveImageResult =
  | { ok: true; method: 'gallery' | 'download' | 'share' | 'cancelled'; savedPath?: string }
  | { ok: true; method: 'preview'; dataUrl: string }
  | { ok: false; error: string };

interface NBDCNativeBridge {
  savePngToGallery?: (base64OrDataUrl: string, filename: string) => string;
}

function getNativeBridge(): NBDCNativeBridge | undefined {
  if (typeof window === 'undefined') return undefined;
  return (window as { NBDCNative?: NBDCNativeBridge }).NBDCNative;
}

function isCapacitorNative(): boolean {
  if (typeof window === 'undefined') return false;
  return Boolean(
    (window as { Capacitor?: { isNativePlatform?: () => boolean } }).Capacitor?.isNativePlatform?.()
  );
}

function canvasToPngBlob(canvas: HTMLCanvasElement): Promise<Blob | null> {
  return new Promise((resolve) => {
    try {
      canvas.toBlob((blob) => resolve(blob), 'image/png', 1.0);
    } catch {
      resolve(null);
    }
  });
}

/**
 * 1-tap direct PNG download:
 * - Android APK: saves straight into Gallery (`Pictures/NBDC`) via native MediaStore bridge.
 * - Web / Mobile Browsers: triggers direct Blob `<a download>` immediately.
 * - Fallback: preview modal if native bridge is unavailable in an older APK shell.
 */
export async function saveCanvasAsPng(
  canvas: HTMLCanvasElement,
  filename: string
): Promise<SaveImageResult> {
  try {
    const dataUrl = canvas.toDataURL('image/png');

    // 1) Native Android APK 1-tap save straight into Gallery (Pictures/NBDC)
    const nativeBridge = getNativeBridge();
    if (nativeBridge?.savePngToGallery) {
      const res = nativeBridge.savePngToGallery(dataUrl, filename);
      if (typeof res === 'string' && res.startsWith('OK:')) {
        return { ok: true, method: 'gallery', savedPath: res.slice(3) };
      }
      const errMsg =
        typeof res === 'string' && res.startsWith('ERR:')
          ? res.slice(4)
          : 'ফোনের গ্যালারিতে ছবি সেভ করা যায়নি।';
      return { ok: false, error: errMsg };
    }

    // 2) Standard web/mobile browser direct 1-tap download
    const blob = await canvasToPngBlob(canvas);
    if (!isCapacitorNative()) {
      const objectUrl = blob ? URL.createObjectURL(blob) : dataUrl;
      const link = document.createElement('a');
      link.href = objectUrl;
      link.download = filename;
      link.rel = 'noopener';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      if (blob) {
        window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1500);
      }

      return { ok: true, method: 'download' };
    }

    // 3) Fallback only if running inside an older APK without NBDCNative bridge
    if (blob && typeof File !== 'undefined') {
      const file = new File([blob], filename, { type: 'image/png' });
      const nav = navigator as Navigator & {
        canShare?: (data?: ShareData) => boolean;
      };
      if (nav.share && (!nav.canShare || nav.canShare({ files: [file] }))) {
        try {
          await nav.share({ files: [file], title: filename });
          return { ok: true, method: 'share' };
        } catch (err) {
          if ((err as { name?: string })?.name === 'AbortError') {
            return { ok: true, method: 'cancelled' };
          }
        }
      }
    }

    return { ok: true, method: 'preview', dataUrl };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'ছবি ডাউনলোড করা যায়নি।',
    };
  }
}
