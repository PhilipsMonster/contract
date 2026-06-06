import { useRef, useState } from 'react'
import { Upload, Trash2, FileText, ShieldCheck, Plus } from 'lucide-react'
import { useAppStore } from '../store/useAppStore'
import { Button } from '../components/ui/Button'
import { Badge } from '../components/ui/Badge'
import { EmptyState } from '../components/ui/EmptyState'
import { TEMPLATE_CATEGORIES, type TemplateCategory } from '../types'
import { detectPlaceholders } from '../lib/docxProcessor'

export default function Templates() {
  const templates = useAppStore((s) => s.templates)
  const addTemplate = useAppStore((s) => s.addTemplate)
  const deleteTemplate = useAppStore((s) => s.deleteTemplate)

  const [pendingFile, setPendingFile] = useState<File | null>(null)
  const [pendingCategory, setPendingCategory] = useState<TemplateCategory>('Serviços')
  const [isDragging, setIsDragging] = useState(false)
  const [isAdding, setIsAdding] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)

  const handleFileDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files[0]
    if (file?.name.endsWith('.docx')) setPendingFile(file)
  }

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) setPendingFile(file)
  }

  const handleAdd = async () => {
    if (!pendingFile) return
    setIsAdding(true)
    try {
      const buffer = await pendingFile.arrayBuffer()
      const placeholders = detectPlaceholders(buffer)
      addTemplate({
        name: pendingFile.name.replace(/\.docx$/i, ''),
        category: pendingCategory,
        fileBuffer: buffer,
        isBuiltIn: false,
        placeholders,
      })
      setPendingFile(null)
      if (fileRef.current) fileRef.current.value = ''
    } finally {
      setIsAdding(false)
    }
  }

  return (
    <div className="p-8 animate-fade-in">
      {/* Header */}
      <div className="mb-10">
        <div className="flex items-baseline gap-3 mb-2">
          <h1 className="font-display text-3xl font-bold text-text-primary">Modelos</h1>
          <span className="text-text-muted font-mono text-sm">/ templates</span>
        </div>
        <p className="text-text-secondary text-sm">
          Carregue arquivos <span className="font-mono text-accent">.docx</span> com marcadores{' '}
          <span className="font-mono text-accent">{'{CAMPO}'}</span> para usar como modelos.
        </p>
        <div className="mt-4 h-px bg-gradient-to-r from-accent/30 via-border to-transparent" />
      </div>

      {/* Upload area */}
      <div className="card-accent mb-6">
        <div className="section-rule">
          <h2 className="font-display text-base font-semibold text-text-primary whitespace-nowrap flex items-center gap-2">
            <Plus size={15} className="text-accent" />
            Adicionar Novo Modelo
          </h2>
        </div>

        <div
          className={`border-2 border-dashed rounded-xl p-10 text-center cursor-pointer transition-all duration-200 ${
            isDragging
              ? 'border-accent bg-accent-dim shadow-[0_0_30px_rgba(0,201,104,0.1)]'
              : pendingFile
              ? 'border-accent/40 bg-accent-dim'
              : 'border-border hover:border-border-bright hover:bg-bg-elevated'
          }`}
          onDragOver={(e) => { e.preventDefault(); setIsDragging(true) }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleFileDrop}
          onClick={() => fileRef.current?.click()}
        >
          <input
            ref={fileRef}
            type="file"
            accept=".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            className="hidden"
            onChange={handleFileInput}
          />
          {pendingFile ? (
            <div className="flex flex-col items-center gap-2">
              <FileText size={30} className="text-accent" strokeWidth={1.5} />
              <div className="text-text-primary font-medium">{pendingFile.name}</div>
              <div className="text-text-muted text-xs font-mono">
                {(pendingFile.size / 1024).toFixed(1)} KB · clique para trocar
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-3">
              <div className="p-3 bg-bg-elevated border border-border rounded-xl">
                <Upload size={24} className="text-text-muted" strokeWidth={1.5} />
              </div>
              <div>
                <span className="text-text-secondary text-sm">
                  Arraste um{' '}
                  <span className="font-mono text-accent font-medium">.docx</span> aqui ou{' '}
                  <span className="text-accent underline underline-offset-2">clique para selecionar</span>
                </span>
              </div>
              <div className="text-text-muted text-xs font-mono">
                Marque os campos com {'{CAMPO}'} no documento
              </div>
            </div>
          )}
        </div>

        {pendingFile && (
          <div className="mt-5 flex items-end gap-3 flex-wrap">
            <div className="flex-1 min-w-44">
              <label className="field-label">Categoria</label>
              <select
                className="input-field"
                value={pendingCategory}
                onChange={(e) => setPendingCategory(e.target.value as TemplateCategory)}
              >
                {TEMPLATE_CATEGORIES.map((c) => (
                  <option key={c} value={c} className="bg-bg-elevated">{c}</option>
                ))}
              </select>
            </div>
            <div className="flex gap-2">
              <Button variant="secondary" size="md" onClick={() => setPendingFile(null)}>
                Cancelar
              </Button>
              <Button size="md" onClick={handleAdd} disabled={isAdding}>
                {isAdding ? 'Adicionando…' : 'Adicionar Modelo'}
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Templates table */}
      <div className="card">
        <div className="section-rule">
          <h2 className="font-display text-base font-semibold text-text-primary whitespace-nowrap">
            Modelos Cadastrados
          </h2>
          <span className="font-mono text-xs text-text-muted">({templates.length})</span>
        </div>

        {templates.length === 0 ? (
          <EmptyState
            icon={FileText}
            title="Nenhum modelo cadastrado"
            description="Carregue um arquivo .docx para começar a gerar contratos."
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left font-mono text-[10px] text-text-muted uppercase tracking-widest py-2.5 pr-4">Nome</th>
                  <th className="text-left font-mono text-[10px] text-text-muted uppercase tracking-widest py-2.5 pr-4">Categoria</th>
                  <th className="text-left font-mono text-[10px] text-text-muted uppercase tracking-widest py-2.5 pr-4">Campos</th>
                  <th className="text-left font-mono text-[10px] text-text-muted uppercase tracking-widest py-2.5 pr-4">Data</th>
                  <th className="py-2.5" />
                </tr>
              </thead>
              <tbody>
                {templates.map((t) => (
                  <tr key={t.id} className="table-row group">
                    <td className="py-3.5 pr-4">
                      <div className="flex items-center gap-2">
                        <FileText size={14} className="text-text-muted shrink-0" strokeWidth={1.5} />
                        <span className="text-text-primary font-medium">{t.name}</span>
                        {t.isBuiltIn && (
                          <ShieldCheck size={13} className="text-accent/60" title="Modelo padrão" />
                        )}
                      </div>
                    </td>
                    <td className="py-3.5 pr-4">
                      <Badge category={t.category} />
                    </td>
                    <td className="py-3.5 pr-4">
                      <div className="flex flex-wrap gap-1">
                        {t.placeholders.length > 0 ? (
                          t.placeholders.map((p) => (
                            <span
                              key={p}
                              className="font-mono text-[11px] bg-accent/10 text-accent border border-accent/20 px-1.5 py-0.5 rounded"
                            >
                              {'{' + p + '}'}
                            </span>
                          ))
                        ) : (
                          <span className="text-text-muted text-xs font-mono">— nenhum detectado</span>
                        )}
                      </div>
                    </td>
                    <td className="py-3.5 pr-4 text-text-muted font-mono text-xs tabular-nums">
                      {new Date(t.uploadedAt).toLocaleDateString('pt-BR')}
                    </td>
                    <td className="py-3.5">
                      {!t.isBuiltIn && (
                        <Button
                          variant="danger"
                          size="sm"
                          onClick={() => deleteTemplate(t.id)}
                        >
                          <Trash2 size={13} />
                          Remover
                        </Button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
