import { from } from 'rxjs'
import { managementClient } from './management-axios.ts'
import type { ManagementPlan, CreateManagementPlanRequest } from '@types'

const fetchMgmtPlans = (apiId: string) =>
  from(managementClient.get<ManagementPlan[]>(`/apis/${apiId}/plans`))

const createMgmtPlan = (apiId: string, req: CreateManagementPlanRequest) =>
  from(managementClient.post<ManagementPlan>(`/apis/${apiId}/plans`, req))

const planAction = (apiId: string, planId: string, action: string) =>
  from(managementClient.post<ManagementPlan>(`/apis/${apiId}/plans/${planId}`, null, { params: { action } }))

export const managementPlanService = {
  fetchMgmtPlans,
  createMgmtPlan,
  planAction,
}
