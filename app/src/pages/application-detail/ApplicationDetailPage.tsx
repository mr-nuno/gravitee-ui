import { useState } from 'react'
import { Tab, Tabs, Typography } from '@mui/material'
import { useParams } from 'react-router'
import { useApplicationDetail } from '@hooks'
import { ApplicationSubscriptions } from './components/ApplicationSubscriptions.tsx'
import { ApplicationMembers } from './components/ApplicationMembers.tsx'
import { PageHeader } from '@components/shared/PageHeader.tsx'
import { LoadingSpinner } from '@components/shared/LoadingSpinner.tsx'

export const ApplicationDetailPage = () => {
  const { applicationId } = useParams<{ applicationId: string }>()
  const { application } = useApplicationDetail(applicationId ?? '')
  const [tab, setTab] = useState(0)

  if (!application) {
    return <LoadingSpinner />
  }

  return (
    <div>
      <PageHeader title={application.name ?? ''} description={application.description} />
      {application.owner && (
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          Owner: {application.owner.display_name ?? application.owner.email}
        </Typography>
      )}
      <Tabs value={tab} onChange={(_, v: number) => { setTab(v) }} sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tab label="Subscriptions" />
        <Tab label="Members" />
      </Tabs>
      {tab === 0 && <ApplicationSubscriptions applicationId={applicationId ?? ''} />}
      {tab === 1 && <ApplicationMembers applicationId={applicationId ?? ''} />}
    </div>
  )
}
