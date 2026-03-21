import { useEffect, useState } from 'react'
import { managementApiService } from '@services'
import { useObservable } from './useObservable.ts'
import type { ManagementApi } from '@types'

export const useMgmtApis = () => {
  const apis = useObservable(managementApiService.mgmtApis$, managementApiService.mgmtApis$.getValue())
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    setLoading(true)
    const sub = managementApiService.fetchMgmtApis().subscribe({
      next: () => { setLoading(false) },
      error: () => { setError('Failed to load management APIs.'); setLoading(false) },
    })
    return () => { sub.unsubscribe() }
  }, [])

  return { apis, loading, error }
}

export const useMgmtApi = (apiId: string) => {
  const [api, setApi] = useState<ManagementApi | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    setLoading(true)
    const sub = managementApiService.fetchMgmtApis().subscribe({
      next: ({ data }) => {
        const found = data.find((a) => a.id === apiId) ?? null
        setApi(found)
        setLoading(false)
      },
      error: () => { setError('Failed to load API.'); setLoading(false) },
    })
    return () => { sub.unsubscribe() }
  }, [apiId])

  return { api, setApi, loading, error }
}
