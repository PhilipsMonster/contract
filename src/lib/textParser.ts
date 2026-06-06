import type { ParsedFields } from '../types'

export function parseContractText(input: string): ParsedFields {
  const fields: ParsedFields = {}
  let remaining = input

  // 1. VALOR — extract monetary amounts first to avoid digit conflicts
  const valorMatch = remaining.match(/R\$\s*[\d.,]+(?:\/\w+)?/i)
  if (valorMatch) {
    fields.VALOR = valorMatch[0].trim()
    remaining = remaining.replace(valorMatch[0], '')
  }

  // 2. CPF / CNPJ
  const docMatch = remaining.match(
    /\b\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}\b|\b\d{3}\.\d{3}\.\d{3}-\d{2}\b/
  )
  if (docMatch) {
    fields.CNPJ_CPF = docMatch[0]
    remaining = remaining.replace(docMatch[0], '')
  }

  // 3. Dates — first match → DATA_INICIO, second → DATA_FIM
  const datePatterns = [
    /\b(\d{1,2})\/(\d{1,2})\/(\d{4})\b/,
    /\b(\d{4})-(\d{2})-(\d{2})\b/,
    /\b(\d{1,2})\s+de\s+\w+\s+de\s+(\d{4})\b/i,
  ]
  const dates: string[] = []
  for (const pat of datePatterns) {
    const m = remaining.match(pat)
    if (m) {
      dates.push(m[0])
      remaining = remaining.replace(m[0], '')
    }
    if (dates.length >= 2) break
  }
  if (dates[0]) fields.DATA_INICIO = dates[0]
  if (dates[1]) fields.DATA_FIM = dates[1]

  // 4. Explicit key:value patterns
  const explicitPatterns: Array<{ key: keyof ParsedFields; pattern: RegExp }> = [
    {
      key: 'CONTRATADO',
      pattern:
        /contratad[oa]\s*[:=]\s*([^\n,;]+?)(?=\s*(?:cpf|cnpj|valor|data|objeto|endere|$))/i,
    },
    {
      key: 'CONTRATADO',
      pattern: /(?:empresa|nome|pessoa)\s*[:=]\s*([^\n,;]+?)(?=\s*(?:cpf|cnpj|valor|data|$))/i,
    },
    {
      key: 'OBJETO',
      pattern: /objeto\s*[:=]\s*([^\n;]+?)(?=\s*(?:valor|data|contratad|$))/i,
    },
    {
      key: 'OBJETO',
      pattern:
        /(?:servi[çc]o|atividade|escopo|anexo\s*i)\s*[:=]\s*([^\n;]+?)(?=\s*(?:valor|data|$))/i,
    },
    {
      key: 'ENDERECO',
      pattern: /endere[çc]o\s*[:=]\s*([^\n;]+?)(?=\s*(?:valor|data|cpf|cnpj|$))/i,
    },
  ]

  for (const { key, pattern } of explicitPatterns) {
    if (fields[key]) continue
    const m = remaining.match(pattern)
    if (m && m[1]?.trim()) {
      fields[key as string] = m[1].trim()
      remaining = remaining.replace(m[0], '')
    }
  }

  // 5. Natural language fallback for CONTRATADO
  if (!fields.CONTRATADO) {
    const nlPatterns = [
      /([A-ZÁÉÍÓÚÀÃÕÊÎÂÔÛ][a-záéíóúàãõêîâôû]+(?:\s+[A-ZÁÉÍÓÚÀÃÕÊÎÂÔÛ][a-záéíóúàãõêîâôû]+)+)\s+ser[aá]\s+o?\s*contratad/i,
      /contratar\s+([A-ZÁÉÍÓÚÀÃÕÊÎÂÔÛ][a-záéíóúàãõêîâôû]+(?:\s+[A-ZÁÉÍÓÚÀÃÕÊÎÂÔÛ][a-záéíóúàãõêîâôû]+)+)/i,
      /(?:para|com)\s+([A-ZÁÉÍÓÚÀÃÕÊÎÂÔÛ][a-záéíóúàãõêîâôû]+(?:\s+[A-ZÁÉÍÓÚÀÃÕÊÎÂÔÛ][a-záéíóúàãõêîâôû]+){1,3})/i,
    ]
    for (const pat of nlPatterns) {
      const m = remaining.match(pat)
      if (m?.[1]) {
        fields.CONTRATADO = m[1].trim()
        break
      }
    }
  }

  // 6. Remaining trimmed text → OBJETO if not yet filled
  const trimmed = remaining.replace(/\s+/g, ' ').trim()
  if (!fields.OBJETO && trimmed.length > 10) {
    fields.OBJETO = trimmed
  }

  return fields
}

export const FIELD_LABELS: Record<string, string> = {
  CONTRATADO: 'Contratado',
  VALOR: 'Valor',
  DATA_INICIO: 'Data de Início',
  DATA_FIM: 'Data de Término',
  OBJETO: 'Objeto / Serviço',
  CNPJ_CPF: 'CPF / CNPJ',
  ENDERECO: 'Endereço',
}
