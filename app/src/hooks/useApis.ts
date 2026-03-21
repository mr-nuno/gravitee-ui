import { useEffect } from 'react'
import { apiService } from '@services'
import { useObservable } from './useObservable.ts'
import type { GetApisParams } from '@services/api.service.ts'

export const useApis = (params?: GetApisParams) => {
  const apis = useObservable(apiService.apis$, [])
  const loading = useObservable(apiService.apisLoading$, false)

  useEffect(() => {
    const sub = apiService.fetchApis(params).subscribe()
    return () => { sub.unsubscribe() }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return { apis, loading }
}

export const useApiDetail = (apiId: string) => {
  const api = useObservable(apiService.currentApi$, null)
  const loading = useObservable(apiService.apiLoading$, false)

  useEffect(() => {
    if (!apiId) {
      return
    }
    const sub = apiService.fetchApiById(apiId).subscribe()
    return () => { sub.unsubscribe() }
  }, [apiId])

  return { api, loading }
}
