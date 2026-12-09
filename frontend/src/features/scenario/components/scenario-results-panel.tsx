'use client'

import { useTranslations } from 'next-intl'
import { ScenarioMessageKey } from '@/utils/i18n/enums/scenario-message-key.enum'
import { TranslationNamespace } from '@/utils/i18n/enums/translation-namespace.enum'
import type { ScenarioResultsPanelProps } from './interfaces/scenario-results-panel-props.interface'
import { ScenarioCellTable } from './scenario-cell-table'
import { ScenarioSummary } from './scenario-summary'

export function ScenarioResultsPanel({
  calculation,
  indicator,
  selectedCellId,
  isCollapsed,
  onCellSelect,
  onCollapseToggle,
}: ScenarioResultsPanelProps) {
  const translate = useTranslations(TranslationNamespace.SCENARIO)

  return (
    <section className="pointer-events-auto flex max-h-full w-full max-w-3xl flex-col rounded bg-white p-3 text-sm text-gray-900 shadow">
      <header className="flex items-center justify-between gap-3">
        <h2 className="text-base font-semibold">
          {translate(ScenarioMessageKey.RESULTS_TITLE)}
        </h2>
        <button
          type="button"
          aria-expanded={!isCollapsed}
          onClick={onCollapseToggle}
          className="rounded px-2 py-1 hover:bg-gray-100"
        >
          {translate(
            isCollapsed
              ? ScenarioMessageKey.RESULTS_EXPAND
              : ScenarioMessageKey.RESULTS_COLLAPSE,
          )}
        </button>
      </header>

      {!isCollapsed && (
        <div className="mt-2 flex min-h-0 flex-col gap-4 overflow-auto">
          <ScenarioSummary summary={calculation.summary} />
          {calculation.cells.length > 0 && (
            <ScenarioCellTable
              results={calculation.cells}
              indicator={indicator}
              selectedCellId={selectedCellId}
              onCellSelect={onCellSelect}
            />
          )}
        </div>
      )}
    </section>
  )
}
