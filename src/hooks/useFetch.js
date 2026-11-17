import { useEffect, useState } from 'react'

export function useFetch(url, params = {}) {
    const query = new URLSearchParams(params).toString()
    const requestUrl = query ? `${url}?${query}` : url

    const [result, setResult] = useState({ requestUrl: null, data: null, error: null })

    useEffect(() => {
        const controller = new AbortController()

        async function load() {
            try {
                const response = await fetch(requestUrl, { signal: controller.signal })
                if (!response.ok) {
                    throw new Error(`Request failed with status ${response.status}`)
                }
                const data = await response.json()
                setResult({ requestUrl, data, error: null })
            } catch (err) {
                if (err.name !== 'AbortError') {
                    setResult({ requestUrl, data: null, error: err.message })
                }
            }
        }

        load()

        return () => controller.abort()
    }, [requestUrl])

    const loading = result.requestUrl !== requestUrl

    return {
        data: loading ? null : result.data,
        loading,
        error: loading ? null : result.error,
    }
}
