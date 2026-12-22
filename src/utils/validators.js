export const MAX_FILES = 10;

export const IMAGE_TYPES = [
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
  'image/gif',
  'image/bmp',
  'image/avif'
];

export function isImageFile(file) {
  return IMAGE_TYPES.includes(file.type) || /\.(jpe?g|png|webp|gif|bmp|avif)$/i.test(file.name);
}

export function validateFiles(files, existingCount = 0) {
  const errors = [];
  const valid = [];

  for (const file of files) {
    if (!isImageFile(file)) {
      errors.push(`"${file.name}" is not a supported image file.`);
      continue;
    }
    if (existingCount + valid.length >= MAX_FILES) {
      errors.push(`Maximum ${MAX_FILES} files allowed.`);
      break;
    }
    valid.push(file);
  }

  return { valid, errors };
}

export function formatBytes(bytes) {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${(bytes / Math.pow(k, i)).toFixed(1)} ${sizes[i]}`;
}