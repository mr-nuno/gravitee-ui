import { BehaviorSubject, from } from 'rxjs'
import { tap, finalize } from 'rxjs/operators'
import { apiClient } from './axios.ts'
import type { Application, ApplicationsResponse } from '@types'
import type { PaginationParams } from '@types'

const applications$ = new BehaviorSubject<Application[]>([])
const currentApplication$ = new BehaviorSubject<Application | null>(null)
const applicationsLoading$ = new BehaviorSubject<boolean>(false)

const fetchApplications = (params?: PaginationParams) => {
  applicationsLoading$.next(true)
  return from(apiClient.get<ApplicationsResponse>('/applications', { params })).pipe(
    tap(({ data }) => { applications$.next(data.data) }),
    finalize(() => { applicationsLoading$.next(false) }),
  )
}

const fetchApplicationById = (applicationId: string) =>
  from(apiClient.get<Application>(`/applications/${applicationId}`)).pipe(
    tap(({ data }) => { currentApplication$.next(data) }),
  )

const createApplication = (data: Partial<Application>) =>
  from(apiClient.post<Application>('/applications', data))

const updateApplication = (applicationId: string, data: Partial<Application>) =>
  from(apiClient.put<Application>(`/applications/${applicationId}`, data))

const deleteApplication = (applicationId: string) =>
  from(apiClient.delete(`/applications/${applicationId}`))

export const applicationService = {
  applications$,
  currentApplication$,
  applicationsLoading$,
  fetchApplications,
  fetchApplicationById,
  createApplication,
  updateApplication,
  deleteApplication,
}
