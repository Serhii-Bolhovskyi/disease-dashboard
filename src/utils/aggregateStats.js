const SUM_KEYS = [
    'cases',
    'todayCases',
    'deaths',
    'todayDeaths',
    'recovered',
    'todayRecovered',
    'active',
]

// Рахує глобальні показники з масиву країн.
// Повертає об'єкт з тими самими назвами полів, що й /v3/covid-19/all,
// тому опис карток у data/cards.jsx лишається без змін.
export function aggregateStats(countries) {
    const totals = {}
    for (const key of SUM_KEYS) {
        totals[key] = countries.reduce((sum, country) => sum + (country[key] ?? 0), 0)
    }

    const population = countries.reduce((sum, country) => sum + (country.population ?? 0), 0)
    const perMillion = (value) => (population > 0 ? (value / population) * 1_000_000 : 0)

    return {
        ...totals,
        casesPerOneMillion: perMillion(totals.cases),
        deathsPerOneMillion: perMillion(totals.deaths),
        recoveredPerOneMillion: perMillion(totals.recovered),
        activePerOneMillion: perMillion(totals.active),
        affectedCountries: countries.length,
    }
}
