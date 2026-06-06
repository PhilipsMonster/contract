export type TemplateCategory =
  | 'Serviços'
  | 'Locação'
  | 'Parceria'
  | 'Consultoria'
  | 'Outros'

export interface ContractTemplate {
  id: string
  name: string
  category: TemplateCategory
  uploadedAt: string
  fileBuffer: ArrayBuffer
  isBuiltIn: boolean
  placeholders: string[]
}

export interface ParsedFields {
  CONTRATADO?: string
  VALOR?: string
  DATA_INICIO?: string
  DATA_FIM?: string
  OBJETO?: string
  CNPJ_CPF?: string
  ENDERECO?: string
  [key: string]: string | undefined
}

export interface GeneratedContract {
  id: string
  templateId: string
  templateName: string
  generatedAt: string
  contractorName: string
  rawInput: string
  parsedFields: ParsedFields
  fileName: string
  fileBuffer: ArrayBuffer
}

export interface AppState {
  templates: ContractTemplate[]
  generatedContracts: GeneratedContract[]
  addTemplate: (t: Omit<ContractTemplate, 'id' | 'uploadedAt'>) => void
  deleteTemplate: (id: string) => void
  addGeneratedContract: (c: Omit<GeneratedContract, 'id' | 'generatedAt'>) => void
  deleteGeneratedContract: (id: string) => void
}

export const TEMPLATE_CATEGORIES: TemplateCategory[] = [
  'Serviços',
  'Locação',
  'Parceria',
  'Consultoria',
  'Outros',
]

export const CATEGORY_COLORS: Record<TemplateCategory, string> = {
  Serviços: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
  Locação: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
  Parceria: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
  Consultoria: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
  Outros: 'bg-slate-500/20 text-slate-300 border-slate-500/30',
}
