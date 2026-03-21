import { BehaviorSubject, from } from 'rxjs'
import { tap } from 'rxjs/operators'
import { managementClient } from './management-axios.ts'
import type { ManagementApi, ImportUrlRequest } from '@types'

const mgmtApis$ = new BehaviorSubject<ManagementApi[]>([])

const fetchMgmtApis = () =>
  from(managementClient.get<ManagementApi[]>('/apis')).pipe(
    tap(({ data }) => { mgmtApis$.next(data) }),
  )

const importApiFromFile = (content: string) =>
  from(
    managementClient.post<ManagementApi>('/apis/import/swagger', content, {
      headers: { 'Content-Type': 'text/plain' },
    }),
  )

const importApiFromUrl = (req: ImportUrlRequest) =>
  from(managementClient.post<ManagementApi>('/apis/import-url', req))

const deployApi = (apiId: string) =>
  from(managementClient.post<unknown>(`/apis/${apiId}/deploy`))

const apiLifecycleAction = (apiId: string, action: string) =>
  from(managementClient.post<ManagementApi>(`/apis/${apiId}`, null, { params: { action } }))

export const managementApiService = {
  mgmtApis$,
  fetchMgmtApis,
  importApiFromFile,
  importApiFromUrl,
  deployApi,
  apiLifecycleAction,
}
