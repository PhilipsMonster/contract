import { FileText, Files, CheckCircle, Clock } from 'lucide-react'
import { useAppStore } from '../store/useAppStore'
import { StatCard } from '../components/ui/StatCard'
import { Badge } from '../components/ui/Badge'
import type { TemplateCategory } from '../types'

export default function Overview() {
  const templates = useAppStore((s) => s.templates)
  const generatedContracts = useAppStore((s) => s.generatedContracts)

  const today = new Date().toISOString().slice(0, 10)
  const todayCount = generatedContracts.filter(
    (c) => c.generatedAt.slice(0, 10) === today
  ).length

  const categoryCounts = templates.reduce<Record<string, number>>((acc, t) => {
    acc[t.category] = (acc[t.category] ?? 0) + 1
    return acc
  }, {})

  const recent = generatedContracts.slice(0, 5)

  return (
    <div className="p-8 animate-fade-in">
      {/* Page header */}
      <div className="mb-10">
        <div className="flex items-baseline gap-3 mb-2">
          <h1 className="font-display text-3xl font-bold text-text-primary">Visão Geral</h1>
          <span className="text-text-muted font-mono text-sm">/ dashboard</span>
        </div>
        <p className="text-text-secondary text-sm">
          Painel de controle do gerador de contratos jurídicos.
        </p>
        <div className="mt-4 h-px bg-gradient-to-r from-accent/30 via-border to-transparent" />
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-10">
        <StatCard
          label="Modelos Cadastrados"
          value={templates.length}
          icon={Files}
          trend={`${templates.filter((t) => t.isBuiltIn).length} modelos padrão`}
          accent="default"
        />
        <StatCard
          label="Contratos Gerados"
          value={generatedContracts.length}
          icon={FileText}
          trend="Total acumulado"
          accent="green"
        />
        <StatCard
          label="Gerados Hoje"
          value={todayCount}
          icon={Clock}
          trend={new Date().toLocaleDateString('pt-BR', { dateStyle: 'long' })}
          accent="gold"
        />
        <StatCard
          label="Categorias Ativas"
          value={Object.keys(categoryCounts).length}
          icon={CheckCircle}
          trend="Tipos de contrato"
          accent="default"
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Category breakdown */}
        <div className="card-accent">
          <div className="section-rule">
            <h2 className="font-display text-base font-semibold text-text-primary whitespace-nowrap">
              Modelos por Categoria
            </h2>
          </div>
          {Object.keys(categoryCounts).length === 0 ? (
            <p className="text-text-muted text-sm font-mono">— nenhum modelo cadastrado</p>
          ) : (
            <div className="space-y-3">
              {Object.entries(categoryCounts).map(([cat, count]) => (
                <div key={cat} className="flex items-center justify-between">
                  <Badge category={cat as TemplateCategory} />
                  <div className="flex items-center gap-3">
                    <div
                      className="h-px bg-border"
                      style={{ width: `${Math.max(20, count * 20)}px` }}
                    />
                    <span className="text-text-secondary font-mono text-xs tabular-nums">
                      {count}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent contracts */}
        <div className="card-accent">
          <div className="section-rule">
            <h2 className="font-display text-base font-semibold text-text-primary whitespace-nowrap">
              Contratos Recentes
            </h2>
          </div>
          {recent.length === 0 ? (
            <p className="text-text-muted text-sm font-mono">— nenhum contrato gerado ainda</p>
          ) : (
            <div className="space-y-1">
              {recent.map((c, i) => (
                <div
                  key={c.id}
                  className="flex items-center justify-between py-2.5 border-b border-border-subtle last:border-0 group"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-text-muted tabular-nums w-5">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <div className="text-sm text-text-primary font-medium group-hover:text-accent transition-colors duration-150">
                        {c.contractorName || 'Contratado não especificado'}
                      </div>
                      <div className="text-xs text-text-muted font-mono">{c.templateName}</div>
                    </div>
                  </div>
                  <div className="text-xs text-text-muted font-mono tabular-nums">
                    {new Date(c.generatedAt).toLocaleDateString('pt-BR')}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
