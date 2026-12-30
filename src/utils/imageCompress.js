/**
 * Client-side image compression and resizing helper for localStorage persistence.
 */

export function compressImageFile(
  file,
  { maxWidth = 800, maxHeight = 800, quality = 0.8, maxRawBytes = 5 * 1024 * 1024, maxResultBytes = 420 * 1024 } = {}
) {
  return new Promise((resolve) => {
    if (!file || !file.type.startsWith('image/')) {
      resolve({ ok: false, error: 'Please select a valid image file (JPG, PNG, or WebP).' });
      return;
    }

    if (file.size > maxRawBytes) {
      resolve({
        ok: false,
        error: 'Selected image is over 5 MB. Please choose a smaller image file.',
      });
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => {
      resolve({ ok: false, error: 'Unable to read the selected image file.' });
    };

    reader.onload = () => {
      const img = new Image();
      img.onerror = () => {
        resolve({ ok: false, error: 'The selected file could not be decoded as an image.' });
      };

      img.onload = () => {
        let { width, height } = img;
        if (width > maxWidth || height > maxHeight) {
          const ratio = Math.min(maxWidth / width, maxHeight / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve({ ok: false, error: 'Browser canvas is unavailable for image compression.' });
          return;
        }

        ctx.drawImage(img, 0, 0, width, height);

        let dataUrl = canvas.toDataURL('image/jpeg', quality);
        // Step down quality once more if still large
        if (dataUrl.length > maxResultBytes * 1.37) {
          dataUrl = canvas.toDataURL('image/jpeg', 0.65);
        }

        if (dataUrl.length > maxResultBytes * 1.37) {
          resolve({
            ok: false,
            error:
              'Image is still too large for browser localStorage after compression. Please use a smaller photo.',
          });
          return;
        }

        resolve({ ok: true, dataUrl });
      };

      img.src = String(reader.result || '');
    };

    reader.readAsDataURL(file);
  });
}
