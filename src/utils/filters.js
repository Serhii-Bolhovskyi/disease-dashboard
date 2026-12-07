export function toQueryParams({ period }) {
    return period === 'yesterday' ? { yesterday: 'true' } : {}
}

export function filterCountries(countries, { search, continent, minCases }) {
    const query = search.trim().toLowerCase()
    const minimum = Number(minCases)

    return countries.filter(
        (country) =>
            (query === '' || country.country.toLowerCase().includes(query)) &&
            (continent === '' || country.continent === continent) &&
            (country.cases ?? 0) >= minimum,
    )
}
