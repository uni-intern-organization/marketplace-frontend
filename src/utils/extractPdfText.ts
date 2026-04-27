/**
 * Извлечение текста из PDF в браузере (pdf.js).
 */
import * as pdfjsLib from 'pdfjs-dist'
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url'

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl

export type PdfExtractErrorCode = 'NOT_PDF' | 'TOO_LARGE' | 'PARSE_FAILED'

export class PdfExtractError extends Error {
  constructor(public readonly code: PdfExtractErrorCode) {
    super(code)
    this.name = 'PdfExtractError'
  }
}

const MAX_BYTES = 10 * 1024 * 1024

export async function extractTextFromPdfFile(file: File): Promise<string> {
  const isPdfMime = file.type === 'application/pdf'
  const isPdfName = file.name.toLowerCase().endsWith('.pdf')
  if (!isPdfMime && !isPdfName) {
    throw new PdfExtractError('NOT_PDF')
  }
  if (file.size > MAX_BYTES) {
    throw new PdfExtractError('TOO_LARGE')
  }

  try {
    const data = new Uint8Array(await file.arrayBuffer())
    const pdf = await pdfjsLib.getDocument({ data }).promise
    const parts: string[] = []
    for (let p = 1; p <= pdf.numPages; p++) {
      const page = await pdf.getPage(p)
      const content = await page.getTextContent()
      const line = content.items
        .map((item) => ('str' in item ? String((item as { str: string }).str) : ''))
        .join(' ')
      parts.push(line)
    }
    return parts.join('\n').replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim()
  } catch {
    throw new PdfExtractError('PARSE_FAILED')
  }
}
