// Converts a single image File to target format using canvas.
export function convertImage(file, targetType) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);

    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const ctx = canvas.getContext('2d');

      // Fill white background for formats without alpha (jpg/bmp)
      if (targetType === 'image/jpeg' || targetType === 'image/bmp') {
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }

      ctx.drawImage(img, 0, 0);

      canvas.toBlob(
        (blob) => {
          URL.revokeObjectURL(url);
          if (!blob) {
            reject(new Error(`Conversion failed for ${file.name}`));
            return;
          }
          resolve({
            blob,
            name: buildOutputName(file.name, targetType),
            size: blob.size,
            type: targetType
          });
        },
        targetType,
        targetType === 'image/jpeg' ? 0.92 : undefined
      );
    };

    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error(`Could not load ${file.name}`));
    };

    img.src = url;
  });
}

export function buildOutputName(originalName, targetType) {
  const base = originalName.replace(/\.[^.]+$/, '');
  const extMap = {
    'image/jpeg': 'jpg',
    'image/png': 'png',
    'image/webp': 'webp',
    'image/bmp': 'bmp'
  };
  return `${base}.${extMap[targetType] || 'png'}`;
}

export function triggerDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}