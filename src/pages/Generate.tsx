import { useState } from 'react'
import {
  ChevronRight,
  FileText,
  Wand2,
  CheckCircle2,
  Edit3,
  Download,
  RotateCcw,
  Lightbulb,
  ArrowRight,
} from 'lucide-react'
import { useAppStore } from '../store/useAppStore'
import { Button } from '../components/ui/Button'
import { Badge } from '../components/ui/Badge'
import { EmptyState } from '../components/ui/EmptyState'
import type { ParsedFields } from '../types'
import { parseContractText, FIELD_LABELS } from '../lib/textParser'
import {
  generateDocxBuffer,
  saveDocx,
  buildOutputFileName,
} from '../lib/docxProcessor'

type Step = 1 | 2 | 3

const QUICK_CHIPS = [
  'Contratado: ',
  'Valor: R$ ',
  'Objeto: ',
  'Data início: ',
  'Data fim: ',
  'CNPJ: ',
  'Endereço: ',
]

const STEP_LABELS = [
  { num: 1, label: 'Selecionar Modelo', sub: 'escolha o template' },
  { num: 2, label: 'Descrever Alterações', sub: 'informe os dados' },
  { num: 3, label: 'Revisar e Gerar', sub: 'confirme e baixe' },
]

export default function Generate() {
  const templates = useAppStore((s) => s.templates)
  const addGeneratedContract = useAppStore((s) => s.addGeneratedContract)

  const [step, setStep] = useState<Step>(1)
  const [selectedTemplateId, setSelectedTemplateId] = useState<string | null>(null)
  const [freeText, setFreeText] = useState('')
  const [parsedFields, setParsedFields] = useState<ParsedFields>({})
  const [success, setSuccess] = useState(false)
  const [isGenerating, setIsGenerating] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const selectedTemplate = templates.find((t) => t.id === selectedTemplateId) ?? null

  const handleParse = () => {
    const fields = parseContractText(freeText)
    setParsedFields(fields)
    setStep(3)
  }

  const handleGenerate = () => {
    if (!selectedTemplate) return
    setIsGenerating(true)
    setError(null)
    try {
      const fileName = buildOutputFileName(parsedFields.CONTRATADO)
      const buffer = generateDocxBuffer(selectedTemplate.fileBuffer, parsedFields)
      saveDocx(buffer, fileName)
      addGeneratedContract({
        templateId: selectedTemplate.id,
        templateName: selectedTemplate.name,
        contractorName: parsedFields.CONTRATADO ?? '',
        rawInput: freeText,
        parsedFields: { ...parsedFields },
        fileName,
        fileBuffer: buffer,
      })
      setSuccess(true)
      setTimeout(() => {
        setSuccess(false)
        setStep(1)
        setSelectedTemplateId(null)
        setFreeText('')
        setParsedFields({})
      }, 3000)
    } catch (err) {
      setError('Erro ao gerar contrato. Verifique se o modelo é válido.')
      console.error(err)
    } finally {
      setIsGenerating(false)
    }
  }

  const handleFieldChange = (key: string, value: string) => {
    setParsedFields((prev) => ({ ...prev, [key]: value }))
  }

  const addChip = (chip: string) => {
    setFreeText((prev) => (prev ? prev + '\n' + chip : chip))
  }

  if (templates.length === 0) {
    return (
      <div className="p-8 flex items-center justify-center h-full">
        <EmptyState
          icon={FileText}
          title="Nenhum modelo disponível"
          description="Adicione modelos na página de Modelos antes de gerar contratos."
        />
      </div>
    )
  }

  if (success) {
    return (
      <div className="p-8 flex items-center justify-center h-full animate-fade-in">
        <div className="text-center">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="w-20 h-20 rounded-2xl bg-accent/10 border border-accent/30 flex items-center justify-center glow-accent">
                <CheckCircle2 size={36} className="text-accent" strokeWidth={1.5} />
              </div>
              <div className="absolute -top-1 -right-1 w-4 h-4 rounded bg-accent animate-pulse" />
            </div>
          </div>
          <h2 className="font-display text-2xl font-bold text-text-primary mb-2">
            Contrato Gerado!
          </h2>
          <p className="text-text-secondary text-sm font-mono">
            download iniciado automaticamente
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="p-8 animate-fade-in">
      {/* Header */}
      <div className="mb-10">
        <div className="flex items-baseline gap-3 mb-2">
          <h1 className="font-display text-3xl font-bold text-text-primary">Gerar Contrato</h1>
          <span className="text-text-muted font-mono text-sm">/ generate</span>
        </div>
        <p className="text-text-secondary text-sm">
          Selecione um modelo, descreva as alterações e baixe o contrato em DOCX.
        </p>
        <div className="mt-4 h-px bg-gradient-to-r from-accent/30 via-border to-transparent" />
      </div>

      {/* Step indicator — horizontal timeline */}
      <div className="flex items-center gap-0 mb-10">
        {STEP_LABELS.map(({ num, label, sub }, i) => {
          const s = num as Step
          const state = step === s ? 'active' : step > s ? 'completed' : 'inactive'
          return (
            <div key={num} className="flex items-center">
              <div className="flex items-center gap-3">
                <div className={`step-indicator ${state}`}>
                  {state === 'completed' ? (
                    <CheckCircle2 size={16} />
                  ) : (
                    <span>{String(num).padStart(2, '0')}</span>
                  )}
                </div>
                <div className="hidden sm:block">
                  <div className={`text-sm font-medium leading-none ${
                    state === 'active' ? 'text-text-primary' :
                    state === 'completed' ? 'text-accent' : 'text-text-muted'
                  }`}>{label}</div>
                  <div className="text-[10px] font-mono text-text-muted mt-0.5">{sub}</div>
                </div>
              </div>
              {i < STEP_LABELS.length - 1 && (
                <div className="flex items-center mx-4">
                  <div className={`h-px w-12 ${step > (i + 1) ? 'bg-accent/50' : 'bg-border'} transition-colors duration-300`} />
                  <ChevronRight size={14} className={step > (i + 1) ? 'text-accent/50' : 'text-text-muted'} />
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Step 1: Template selection */}
      {step === 1 && (
        <div className="animate-slide-up">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 mb-6">
            {templates.map((t) => (
              <button
                key={t.id}
                onClick={() => setSelectedTemplateId(t.id)}
                className={`card text-left transition-all duration-200 cursor-pointer group ${
                  selectedTemplateId === t.id
                    ? 'border-l-2 border-l-accent border-accent/30 bg-accent-dim glow-accent'
                    : 'hover:border-border-bright border-l-2 border-l-transparent'
                }`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-2.5 rounded-lg border transition-colors duration-200 ${
                    selectedTemplateId === t.id
                      ? 'bg-accent/10 border-accent/30 text-accent'
                      : 'bg-bg-elevated border-border text-text-muted group-hover:text-text-secondary'
                  }`}>
                    <FileText size={18} strokeWidth={1.5} />
                  </div>
                  <Badge category={t.category} />
                </div>
                <div className="font-display font-semibold text-text-primary text-base mb-1 leading-tight">
                  {t.name}
                </div>
                {t.placeholders.length > 0 && (
                  <div className="text-[11px] font-mono text-text-muted mt-2 flex flex-wrap gap-1">
                    {t.placeholders.map((p) => (
                      <span key={p} className={`px-1.5 py-0.5 rounded border ${
                        selectedTemplateId === t.id
                          ? 'bg-accent/10 border-accent/20 text-accent'
                          : 'bg-bg-elevated border-border-subtle text-text-muted'
                      }`}>
                        {'{' + p + '}'}
                      </span>
                    ))}
                  </div>
                )}
              </button>
            ))}
          </div>
          <Button
            size="lg"
            disabled={!selectedTemplateId}
            onClick={() => setStep(2)}
          >
            Continuar
            <ArrowRight size={16} />
          </Button>
        </div>
      )}

      {/* Step 2: Free text input */}
      {step === 2 && selectedTemplate && (
        <div className="max-w-2xl animate-slide-up">
          {/* Selected template pill */}
          <div className="flex items-center gap-3 mb-5 p-3 bg-bg-elevated border border-border rounded-xl">
            <FileText size={15} className="text-accent" strokeWidth={1.5} />
            <span className="font-display font-semibold text-text-primary text-sm">{selectedTemplate.name}</span>
            <Badge category={selectedTemplate.category} />
            <span className="ml-auto text-[10px] font-mono text-text-muted">
              campos: {selectedTemplate.placeholders.join(', ') || '—'}
            </span>
          </div>

          {/* Tip */}
          <div className="flex gap-3 p-3.5 bg-gold/5 border border-gold/15 rounded-xl mb-5">
            <Lightbulb size={15} className="text-gold shrink-0 mt-0.5" strokeWidth={1.5} />
            <p className="text-text-secondary text-xs leading-relaxed">
              Descreva quem será o contratado e o que alterar. Use{' '}
              <span className="font-mono text-accent">Campo: Valor</span> ou linguagem natural em português.
            </p>
          </div>

          {/* Quick chips */}
          <div className="flex flex-wrap gap-1.5 mb-3">
            {QUICK_CHIPS.map((chip) => (
              <button
                key={chip}
                onClick={() => addChip(chip)}
                className="font-mono text-xs bg-bg-elevated hover:bg-bg-hover border border-border hover:border-accent/40 text-accent px-2.5 py-1 rounded-md transition-all duration-150"
              >
                {chip}
              </button>
            ))}
          </div>

          <textarea
            className="input-field resize-none mb-5"
            rows={9}
            placeholder={`Exemplos:\nContratado: João Silva\nValor: R$ 5.000,00\nObjeto: Desenvolvimento de sistema web\nData início: 01/07/2026\nData fim: 31/12/2026\n\nOu em texto livre:\nO contrato será firmado com João Silva para prestação de serviços de TI pelo valor de R$ 8.500,00`}
            value={freeText}
            onChange={(e) => setFreeText(e.target.value)}
          />

          <div className="flex gap-3">
            <Button variant="secondary" onClick={() => setStep(1)}>
              Voltar
            </Button>
            <Button onClick={handleParse} disabled={freeText.trim().length < 3}>
              <Wand2 size={15} />
              Interpretar Campos
            </Button>
          </div>
        </div>
      )}

      {/* Step 3: Review and generate */}
      {step === 3 && selectedTemplate && (
        <div className="max-w-2xl animate-slide-up">
          <div className="card-accent mb-5">
            <div className="section-rule">
              <h2 className="font-display text-base font-semibold text-text-primary whitespace-nowrap flex items-center gap-2">
                <Edit3 size={14} className="text-accent" />
                Campos Interpretados
              </h2>
              <span className="text-xs text-text-muted font-mono">edite se necessário</span>
            </div>

            {Object.keys(parsedFields).filter((k) => parsedFields[k]).length === 0 ? (
              <p className="text-text-muted text-sm font-mono">
                — nenhum campo identificado. Volte e adicione mais detalhes.
              </p>
            ) : (
              <div className="space-y-4">
                {Object.entries(parsedFields)
                  .filter(([, v]) => v)
                  .map(([key, value]) => (
                    <div key={key}>
                      <label className="field-label">
                        {FIELD_LABELS[key] ?? key}
                      </label>
                      <input
                        type="text"
                        className="input-field"
                        value={value ?? ''}
                        onChange={(e) => handleFieldChange(key, e.target.value)}
                      />
                    </div>
                  ))}
              </div>
            )}

            {/* Unpopulated fields from template */}
            {selectedTemplate.placeholders
              .filter((p) => !parsedFields[p])
              .length > 0 && (
                <div className="mt-5 pt-4 border-t border-border-subtle">
                  <div className="text-[10px] font-mono text-text-muted uppercase tracking-widest mb-3">
                    Campos do modelo não preenchidos
                  </div>
                  <div className="space-y-3">
                    {selectedTemplate.placeholders
                      .filter((p) => !parsedFields[p])
                      .map((p) => (
                        <div key={p}>
                          <label className="field-label">
                            {FIELD_LABELS[p] ?? p}
                          </label>
                          <input
                            type="text"
                            className="input-field opacity-75 focus:opacity-100"
                            placeholder={`Valor para {${p}}`}
                            onChange={(e) => handleFieldChange(p, e.target.value)}
                          />
                        </div>
                      ))}
                  </div>
                </div>
              )}
          </div>

          {error && (
            <div className="bg-danger-subtle border border-danger/30 text-danger text-sm rounded-xl px-4 py-3 mb-5 font-mono">
              ✕ {error}
            </div>
          )}

          <div className="flex gap-3">
            <Button variant="secondary" onClick={() => setStep(2)}>
              <RotateCcw size={14} />
              Reeditar
            </Button>
            <Button onClick={handleGenerate} disabled={isGenerating}>
              <Download size={15} />
              {isGenerating ? 'Gerando…' : 'Gerar e Baixar Contrato'}
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
