import PizZip from 'pizzip'
import Docxtemplater from 'docxtemplater'
import { saveAs } from 'file-saver'
import type { ParsedFields } from '../types'

export function detectPlaceholders(buffer: ArrayBuffer): string[] {
  try {
    const zip = new PizZip(buffer)
    const xml = zip.files['word/document.xml']?.asText() ?? ''
    const matches = [...xml.matchAll(/\{([A-Z_]+)\}/g)]
    return [...new Set(matches.map((m) => m[1]))]
  } catch {
    return []
  }
}

export function generateDocxBuffer(
  templateBuffer: ArrayBuffer,
  fields: ParsedFields
): ArrayBuffer {
  const zip = new PizZip(templateBuffer)
  // Custom parser so missing placeholders render as empty string instead of throwing
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const nullSafeParser = (tag: string) => ({ get: (scope: any) => scope[tag] ?? '' })
  const doc = new Docxtemplater(zip, {
    paragraphLoop: true,
    linebreaks: true,
    parser: nullSafeParser,
  })

  doc.render(fields)

  return doc.getZip().generate({
    type: 'arraybuffer',
    mimeType:
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    compression: 'DEFLATE',
  }) as ArrayBuffer
}

export function saveDocx(buffer: ArrayBuffer, fileName: string): void {
  const blob = new Blob([buffer], {
    type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  })
  saveAs(blob, fileName)
}

export function buildOutputFileName(contractorName?: string): string {
  const safeName = (contractorName ?? 'Contrato')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-zA-Z0-9 ]/g, '')
    .trim()
    .replace(/\s+/g, '_')
  const date = new Date().toISOString().slice(0, 10)
  return `Contrato_${safeName}_${date}.docx`
}
