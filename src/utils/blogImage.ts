const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp']

/** Сжимает изображение в JPEG data URL для хранения в localStorage */
export async function compressImageToDataUrl(
  file: File,
  options?: { maxWidth?: number; maxHeight?: number; maxDataUrlLength?: number }
): Promise<string> {
  if (!ALLOWED_TYPES.includes(file.type)) {
    throw new Error('INVALID_TYPE')
  }
  const maxW = options?.maxWidth ?? 1280
  const maxH = options?.maxHeight ?? 720
  const maxLen = options?.maxDataUrlLength ?? 1_100_000 // ~800KB полезной нагрузки

  const bitmap = await createImageBitmap(file)
  try {
    let w = bitmap.width
    let h = bitmap.height
    const scale = Math.min(1, maxW / w, maxH / h)
    w = Math.max(1, Math.round(w * scale))
    h = Math.max(1, Math.round(h * scale))

    const canvas = document.createElement('canvas')
    canvas.width = w
    canvas.height = h
    const ctx = canvas.getContext('2d')
    if (!ctx) throw new Error('NO_CONTEXT')
    ctx.drawImage(bitmap, 0, 0, w, h)

    let quality = 0.88
    let dataUrl = canvas.toDataURL('image/jpeg', quality)
    while (dataUrl.length > maxLen && quality > 0.45) {
      quality -= 0.07
      dataUrl = canvas.toDataURL('image/jpeg', quality)
    }
    if (dataUrl.length > maxLen) {
      throw new Error('TOO_LARGE')
    }
    return dataUrl
  } finally {
    bitmap.close()
  }
}
