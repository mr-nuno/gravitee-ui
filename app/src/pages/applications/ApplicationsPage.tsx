import { Grid2 as Grid } from '@mui/material'
import { useApplications } from '@hooks'
import { ApplicationCard } from './components/ApplicationCard.tsx'
import { PageHeader } from '@components/shared/PageHeader.tsx'
import { LoadingSpinner } from '@components/shared/LoadingSpinner.tsx'
import { EmptyState } from '@components/shared/EmptyState.tsx'

export const ApplicationsPage = () => {
  const { applications, loading } = useApplications()

  return (
    <div>
      <PageHeader title="Applications" description="Manage your registered applications." />
      {loading && <LoadingSpinner />}
      {!loading && applications.length === 0 && <EmptyState message="No applications found." />}
      {!loading && applications.length > 0 && (
        <Grid container spacing={2}>
          {applications.map((app) => (
            <Grid key={app.id} size={{ xs: 12, sm: 6, lg: 4 }}>
              <ApplicationCard application={app} />
            </Grid>
          ))}
        </Grid>
      )}
    </div>
  )
}
