export type SaveImageResult =
  | { ok: true; method: 'download' | 'share' | 'cancelled' }
  | { ok: true; method: 'preview'; dataUrl: string }
  | { ok: false; error: string };

function isCapacitorNative(): boolean {
  if (typeof window === 'undefined') return false;
  return Boolean(
    (window as { Capacitor?: { isNativePlatform?: () => boolean } }).Capacitor?.isNativePlatform?.()
  );
}

function isMobileDevice(): boolean {
  if (typeof navigator === 'undefined') return false;
  return /Android|iPhone|iPad|iPod/i.test(navigator.userAgent || '');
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
 * Reliably saves/exports a canvas PNG across Desktop browsers, Mobile browsers,
 * and Capacitor Android WebView (where `<a download>` on data URLs silently fails).
 */
export async function saveCanvasAsPng(
  canvas: HTMLCanvasElement,
  filename: string
): Promise<SaveImageResult> {
  try {
    const dataUrl = canvas.toDataURL('image/png');
    const blob = await canvasToPngBlob(canvas);

    // On Android APK or mobile browsers, prefer native Share sheet with File
    // so users can save directly to Gallery/Files or send via WhatsApp.
    if (blob && (isCapacitorNative() || isMobileDevice()) && typeof File !== 'undefined') {
      const file = new File([blob], filename, { type: 'image/png' });
      const nav = navigator as Navigator & {
        canShare?: (data?: ShareData) => boolean;
      };
      if (nav.share && (!nav.canShare || nav.canShare({ files: [file] }))) {
        try {
          await nav.share({
            files: [file],
            title: filename,
          });
          return { ok: true, method: 'share' };
        } catch (err) {
          const errName = (err as { name?: string })?.name || '';
          if (errName === 'AbortError') {
            return { ok: true, method: 'cancelled' };
          }
          // Fall through to preview/download fallback
        }
      }
    }

    // Inside Capacitor Android WebView, `<a download>` is silently ignored;
    // return preview dataUrl so the user can view and long-press save reliably.
    if (isCapacitorNative()) {
      return { ok: true, method: 'preview', dataUrl };
    }

    // Standard browser Blob download (much more reliable than data: URL)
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
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'ছবি তৈরি করা যায়নি।',
    };
  }
}
