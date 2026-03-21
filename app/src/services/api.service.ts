import { BehaviorSubject, from } from 'rxjs'
import { tap, finalize } from 'rxjs/operators'
import { apiClient } from './axios.ts'
import type { Api, ApisResponse, PagesResponse, PlansResponse, RatingsResponse } from '@types'
import type { PaginationParams } from '@types'

export interface GetApisParams extends PaginationParams {
  category?: string
  label?: string
  version?: string
  name?: string
  filter?: string
  promoted?: boolean
}

const apis$ = new BehaviorSubject<Api[]>([])
const currentApi$ = new BehaviorSubject<Api | null>(null)
const apisLoading$ = new BehaviorSubject<boolean>(false)
const apiLoading$ = new BehaviorSubject<boolean>(false)

const fetchApis = (params?: GetApisParams) => {
  apisLoading$.next(true)
  return from(apiClient.get<ApisResponse>('/apis', { params })).pipe(
    tap(({ data }) => { apis$.next(data.data) }),
    finalize(() => { apisLoading$.next(false) }),
  )
}

const searchApis = (query: string, params?: PaginationParams) => {
  apisLoading$.next(true)
  return from(
    apiClient.post<ApisResponse>('/apis/_search', null, { params: { q: query, ...params } }),
  ).pipe(
    tap(({ data }) => { apis$.next(data.data) }),
    finalize(() => { apisLoading$.next(false) }),
  )
}

const fetchApiById = (apiId: string) => {
  apiLoading$.next(true)
  return from(apiClient.get<Api>(`/apis/${apiId}`)).pipe(
    tap(({ data }) => { currentApi$.next(data) }),
    finalize(() => { apiLoading$.next(false) }),
  )
}

const fetchApiPages = (apiId: string) =>
  from(apiClient.get<PagesResponse>(`/apis/${apiId}/pages`))

const fetchApiPlans = (apiId: string) =>
  from(apiClient.get<PlansResponse>(`/apis/${apiId}/plans`))

const fetchApiRatings = (apiId: string, params?: PaginationParams) =>
  from(apiClient.get<RatingsResponse>(`/apis/${apiId}/ratings`, { params }))

export const apiService = {
  apis$,
  currentApi$,
  apisLoading$,
  apiLoading$,
  fetchApis,
  searchApis,
  fetchApiById,
  fetchApiPages,
  fetchApiPlans,
  fetchApiRatings,
}
