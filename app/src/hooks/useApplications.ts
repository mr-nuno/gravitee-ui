import { useEffect } from 'react'
import { applicationService } from '@services'
import { useObservable } from './useObservable.ts'

export const useApplications = () => {
  const applications = useObservable(applicationService.applications$, [])
  const loading = useObservable(applicationService.applicationsLoading$, false)

  useEffect(() => {
    const sub = applicationService.fetchApplications().subscribe()
    return () => { sub.unsubscribe() }
  }, [])

  return { applications, loading }
}

export const useApplicationDetail = (applicationId: string) => {
  const application = useObservable(applicationService.currentApplication$, null)

  useEffect(() => {
    if (!applicationId) {
      return
    }
    const sub = applicationService.fetchApplicationById(applicationId).subscribe()
    return () => { sub.unsubscribe() }
  }, [applicationId])

  return { application }
}
