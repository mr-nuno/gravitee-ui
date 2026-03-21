import { Box, Chip, Tab, Tabs, Typography } from '@mui/material'
import { useState } from 'react'
import { useParams } from 'react-router'
import { useApiDetail } from '@hooks'
import { ApiPlans } from './components/ApiPlans.tsx'
import { ApiDocumentation } from './components/ApiDocumentation.tsx'
import { ApiRatings } from './components/ApiRatings.tsx'
import { LoadingSpinner } from '@components/shared/LoadingSpinner.tsx'

export const ApiDetailPage = () => {
  const { apiId } = useParams<{ apiId: string }>()
  const { api, loading } = useApiDetail(apiId ?? '')
  const [tab, setTab] = useState(0)

  if (loading) {
    return <LoadingSpinner />
  }

  if (!api) {
    return <Typography>API not found.</Typography>
  }

  return (
    <div>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1 }}>
        <Typography variant="h5" fontWeight={700}>{api.name}</Typography>
        <Chip label={`v${api.version}`} size="small" />
      </Box>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
        {api.description}
      </Typography>
      <Tabs value={tab} onChange={(_, v: number) => { setTab(v) }} sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tab label="Plans" />
        <Tab label="Documentation" />
        <Tab label="Ratings" />
      </Tabs>
      {tab === 0 && <ApiPlans apiId={api.id} />}
      {tab === 1 && <ApiDocumentation apiId={api.id} />}
      {tab === 2 && <ApiRatings apiId={api.id} />}
    </div>
  )
}
