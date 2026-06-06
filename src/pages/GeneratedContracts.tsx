import { Download, Trash2, Archive, FileText } from 'lucide-react'
import { useAppStore } from '../store/useAppStore'
import { Button } from '../components/ui/Button'
import { EmptyState } from '../components/ui/EmptyState'
import { saveDocx } from '../lib/docxProcessor'

export default function GeneratedContracts() {
  const generatedContracts = useAppStore((s) => s.generatedContracts)
  const deleteGeneratedContract = useAppStore((s) => s.deleteGeneratedContract)

  const handleDownload = (id: string) => {
    const contract = generatedContracts.find((c) => c.id === id)
    if (!contract) return
    saveDocx(contract.fileBuffer, contract.fileName)
  }

  return (
    <div className="p-8 animate-fade-in">
      {/* Header */}
      <div className="mb-10">
        <div className="flex items-baseline gap-3 mb-2">
          <h1 className="font-display text-3xl font-bold text-text-primary">Contratos Gerados</h1>
          <span className="text-text-muted font-mono text-sm">/ history</span>
        </div>
        <p className="text-text-secondary text-sm">
          Histórico de todos os contratos gerados nesta sessão.
        </p>
        <div className="mt-4 h-px bg-gradient-to-r from-accent/30 via-border to-transparent" />
      </div>

      <div className="card">
        {generatedContracts.length === 0 ? (
          <EmptyState
            icon={Archive}
            title="Nenhum contrato gerado"
            description="Vá para Gerar Contrato para criar seu primeiro contrato personalizado."
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  {['#', 'Arquivo', 'Contratado', 'Modelo', 'Valor', 'Gerado em', ''].map((h) => (
                    <th
                      key={h}
                      className="text-left font-mono text-[10px] text-text-muted uppercase tracking-widest py-2.5 pr-4 last:pr-0"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {generatedContracts.map((c, i) => (
                  <tr key={c.id} className="table-row group">
                    <td className="py-3.5 pr-4">
                      <span className="font-mono text-xs text-text-muted tabular-nums">
                        {String(generatedContracts.length - i).padStart(2, '0')}
                      </span>
                    </td>
                    <td className="py-3.5 pr-4">
                      <div className="flex items-center gap-2">
                        <FileText size={13} className="text-accent/60 shrink-0" strokeWidth={1.5} />
                        <span className="font-mono text-xs text-text-secondary truncate max-w-40 group-hover:text-text-primary transition-colors">
                          {c.fileName}
                        </span>
                      </div>
                    </td>
                    <td className="py-3.5 pr-4">
                      <span className="text-text-primary font-medium">
                        {c.contractorName || (
                          <span className="text-text-muted italic font-mono text-xs">não especificado</span>
                        )}
                      </span>
                    </td>
                    <td className="py-3.5 pr-4">
                      <span className="text-text-secondary text-xs font-mono">{c.templateName}</span>
                    </td>
                    <td className="py-3.5 pr-4">
                      <span className="text-accent font-mono text-xs">
                        {c.parsedFields.VALOR ?? <span className="text-text-muted">—</span>}
                      </span>
                    </td>
                    <td className="py-3.5 pr-4 font-mono text-xs text-text-muted tabular-nums whitespace-nowrap">
                      {new Date(c.generatedAt).toLocaleString('pt-BR', {
                        dateStyle: 'short',
                        timeStyle: 'short',
                      })}
                    </td>
                    <td className="py-3.5">
                      <div className="flex items-center gap-2">
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={() => handleDownload(c.id)}
                        >
                          <Download size={13} />
                          Baixar
                        </Button>
                        <Button
                          variant="danger"
                          size="sm"
                          onClick={() => deleteGeneratedContract(c.id)}
                        >
                          <Trash2 size={13} />
                        </Button>
                      </div>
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
