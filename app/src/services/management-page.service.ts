import { from } from 'rxjs'
import { managementClient } from './management-axios.ts'
import type { ManagementPage, CreateManagementPageRequest } from '@types'

const fetchMgmtPages = (apiId: string) =>
  from(managementClient.get<ManagementPage[]>(`/apis/${apiId}/pages`))

const createMgmtPage = (apiId: string, req: CreateManagementPageRequest) =>
  from(managementClient.post<ManagementPage>(`/apis/${apiId}/pages`, req))

const updatePagePublished = (apiId: string, pageId: string, published: boolean) =>
  from(managementClient.put<ManagementPage>(`/apis/${apiId}/pages/${pageId}`, { published }))

export const managementPageService = {
  fetchMgmtPages,
  createMgmtPage,
  updatePagePublished,
}
