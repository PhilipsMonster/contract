import { create } from 'zustand'
import type { AppState, ContractTemplate, GeneratedContract } from '../types'
import { getBuiltInTemplates } from '../lib/sampleTemplates'

export const useAppStore = create<AppState>()((set) => ({
  templates: getBuiltInTemplates(),
  generatedContracts: [],

  addTemplate: (t: Omit<ContractTemplate, 'id' | 'uploadedAt'>) =>
    set((state) => ({
      templates: [
        ...state.templates,
        {
          ...t,
          id: crypto.randomUUID(),
          uploadedAt: new Date().toISOString(),
        },
      ],
    })),

  deleteTemplate: (id: string) =>
    set((state) => ({
      templates: state.templates.filter((t) => t.id !== id),
    })),

  addGeneratedContract: (c: Omit<GeneratedContract, 'id' | 'generatedAt'>) =>
    set((state) => ({
      generatedContracts: [
        {
          ...c,
          id: crypto.randomUUID(),
          generatedAt: new Date().toISOString(),
        },
        ...state.generatedContracts,
      ],
    })),

  deleteGeneratedContract: (id: string) =>
    set((state) => ({
      generatedContracts: state.generatedContracts.filter((c) => c.id !== id),
    })),
}))
