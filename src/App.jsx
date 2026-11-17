import { useMemo, useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { COUNTRIES_URL } from './api/endpoints.js'
import { CARDS } from './data/cards.jsx'
import { DEFAULT_FILTERS } from './data/filters.js'
import { useDebounce } from './hooks/useDebounce.js'
import { useFetch } from './hooks/useFetch.js'
import { useSort } from './hooks/useSort.js'
import { aggregateStats } from './utils/aggregateStats.js'
import { filterCountries, toQueryParams } from './utils/filters.js'
import { formatCompact, formatFull, formatPerMillion } from './utils/formatNumber.js'
import AsyncContent from './components/AsyncContent.jsx'
import CountriesTable from './components/CountriesTable.jsx'
import FilterPanel from './components/FilterPanel.jsx'
import KpiCard from './components/KpiCard.jsx'
import Toggle from './components/Toggle.jsx'

const NO_DATA = []

function App() {
    const { control, reset } = useForm({ defaultValues: DEFAULT_FILTERS })
    const filters = useWatch({ control })
    const debouncedFilters = useDebounce(filters, 400)

    const { data, loading, error } = useFetch(COUNTRIES_URL, toQueryParams(debouncedFilters))

    const countries = useMemo(
        () => filterCountries(data ?? NO_DATA, debouncedFilters),
        [data, debouncedFilters],
    )
    const { sortedRows, sort, toggleSort } = useSort(countries, 'cases', 'desc')
    const stats = useMemo(() => aggregateStats(countries), [countries])

    const [isPerMillion, setIsPerMillion] = useState(false)
    const toggleMode = () => setIsPerMillion((prev) => !prev)

    return (
        <div className="m-2 mt-4">
            <div className="flex w-full items-center justify-between pb-4">
                <h1 className="text-xl font-medium">Global COVID-19 statistics: cases and outcomes</h1>
                <Toggle
                    isOn={isPerMillion}
                    onToggle={toggleMode}
                    labelOn="Show Absolute"
                    labelOff="Show Stats Per Million"
                />
            </div>

            <FilterPanel control={control} onReset={() => reset()} />

            <AsyncContent
                isLoading={loading}
                error={error}
                isEmpty={countries.length === 0}
                emptyMessage="No countries match the selected filters."
            >
                <div className="flex flex-wrap gap-4">
                    {CARDS.map((card) => {
                        const showPerMillion = isPerMillion && card.perMillionKey !== undefined
                        const raw = stats[showPerMillion ? card.perMillionKey : card.absoluteKey]

                        return (
                            <KpiCard
                                key={card.id}
                                title={card.title}
                                icon={card.icon}
                                value={showPerMillion ? formatPerMillion(raw) : formatCompact(raw)}
                                fullValue={showPerMillion ? undefined : formatFull(raw)}
                                change={!showPerMillion && card.todayKey ? stats[card.todayKey] : undefined}
                            />
                        )
                    })}
                </div>

                <section className="mt-6">
                    <h2 className="mb-2 text-lg font-medium">Countries</h2>
                    <CountriesTable rows={sortedRows} sort={sort} onSort={toggleSort} />
                </section>

            </AsyncContent>
        </div>
    )
}

export default App
