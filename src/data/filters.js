export const DEFAULT_FILTERS = {
    search: '',
    continent: '',
    minCases: '0',
    period: 'today',
}

export const CONTINENT_OPTIONS = [
    { value: '', label: 'All continents' },
    { value: 'Asia', label: 'Asia' },
    { value: 'Europe', label: 'Europe' },
    { value: 'Africa', label: 'Africa' },
    { value: 'North America', label: 'North America' },
    { value: 'South America', label: 'South America' },
    { value: 'Australia/Oceania', label: 'Australia / Oceania' },
]

export const MIN_CASES_OPTIONS = [
    { value: '0', label: 'Any number of cases' },
    { value: '1000000', label: '1M+ cases' },
    { value: '10000000', label: '10M+ cases' },
]

export const PERIOD_OPTIONS = [
    { value: 'today', label: 'Today' },
    { value: 'yesterday', label: 'Yesterday' },
]
