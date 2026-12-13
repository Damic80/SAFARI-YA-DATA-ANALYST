import { MONTH_NAMES_SW } from './constants';

export const pad = (n: number) => String(n).padStart(2, '0');

export const isoOf = (d: Date) =>
  `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

export const todayIso = () => isoOf(new Date());

export const monthKeyOf = (iso: string) => iso.slice(0, 7);

export const fmtD = (iso?: string) => {
  if (!iso) return '';
  return `${iso.slice(8, 10)}/${iso.slice(5, 7)}/${iso.slice(0, 4)}`;
};

export const fmtDT = (ms: number) => {
  const d = new Date(ms);
  return `${fmtD(isoOf(d))} saa ${pad(d.getHours())}:${pad(d.getMinutes())}`;
};

export const monthLabel = (k: string) => {
  const m = parseInt(k.slice(5, 7), 10) - 1;
  const y = k.slice(0, 4);
  return `${MONTH_NAMES_SW[m] || ''} ${y}`;
};

export const monthLabelUp = (k: string) => monthLabel(k).toUpperCase();

export const uid = (p = 'id') =>
  `${p}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;

export const initials = (name?: string) =>
  (name || '?')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();

export const esc = (s: any) =>
  String(s == null ? '' : s).replace(
    /[&<>"']/g,
    (c) =>
      ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;',
      }[c] || c)
  );

// Secure password hashing
export async function hashPassword(plain: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(plain);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
}

// Convert image/file to base64
export function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

// Compress and clean image background
export async function optimizeImage(
  dataUrlOrFile: string | File,
  maxDim = 1200,
  removeWhiteBg = false
): Promise<string> {
  return new Promise(async (resolve, reject) => {
    try {
      const src =
        typeof dataUrlOrFile === 'string'
          ? dataUrlOrFile
          : await fileToBase64(dataUrlOrFile);
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        let w = img.width;
        let h = img.height;
        if (w > maxDim || h > maxDim) {
          if (w > h) {
            h = Math.round((h * maxDim) / w);
            w = maxDim;
          } else {
            w = Math.round((w * maxDim) / h);
            h = maxDim;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) return resolve(src);

        ctx.drawImage(img, 0, 0, w, h);

        if (removeWhiteBg) {
          const imgData = ctx.getImageData(0, 0, w, h);
          const data = imgData.data;
          for (let i = 0; i < data.length; i += 4) {
            const minColor = Math.min(data[i], data[i + 1], data[i + 2]);
            if (minColor >= 238) {
              data[i + 3] = 0; // Transparent
            } else if (minColor > 195) {
              data[i + 3] = Math.min(
                data[i + 3],
                Math.round(((238 - minColor) / 43) * 255)
              );
            }
          }
          ctx.putImageData(imgData, 0, 0);
          resolve(canvas.toDataURL('image/png'));
        } else {
          resolve(canvas.toDataURL('image/jpeg', 0.88));
        }
      };
      img.onerror = () => resolve(src);
      img.src = src;
    } catch (e) {
      reject(e);
    }
  });
}

// Download file trigger in browser
export function downloadDataUrl(filename: string, dataUrl: string) {
  const a = document.createElement('a');
  a.download = filename;
  a.href = dataUrl;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

// Download raw Blob
export function downloadBlob(filename: string, blob: Blob) {
  const url = URL.createObjectURL(blob);
  downloadDataUrl(filename, url);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
