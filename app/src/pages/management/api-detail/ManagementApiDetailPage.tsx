import { useState } from 'react'
import { useParams, useSearchParams } from 'react-router'
import {
  Alert,
  Box,
  CircularProgress,
  Tab,
  Tabs,
  Typography,
} from '@mui/material'
import { useMgmtApi } from '@hooks'
import { ApiOverview } from './components/ApiOverview.tsx'
import { ApiPlansManager } from './components/ApiPlansManager.tsx'
import { ApiDocsManager } from './components/ApiDocsManager.tsx'
import { ApiSubscriptionsManager } from './components/ApiSubscriptionsManager.tsx'
import type { ManagementApi } from '@types'

export const ManagementApiDetailPage = () => {
  const { apiId } = useParams<{ apiId: string }>()
  const [searchParams] = useSearchParams()
  const [tab, setTab] = useState(0)
  const { api, setApi, loading, error } = useMgmtApi(apiId ?? '')

  if (loading)
  {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 8 }}>
        <CircularProgress />
      </Box>
    )
  }

  if (error || !api)
  {
    return <Typography color="error">{error ?? 'API not found.'}</Typography>
  }

  return (
    <Box>
      {searchParams.get('imported') === 'true' && (
        <Alert severity="info" sx={{ mb: 2 }}>
          API imported successfully. Add a plan, then deploy to the gateway.
        </Alert>
      )}
      <Typography variant="h5" fontWeight={600}>{api.name}</Typography>
      <Typography variant="subtitle2" color="text.secondary" mb={2}>v{api.version}</Typography>
      <Tabs value={tab} onChange={(_, v: number) => { setTab(v) }} sx={{ mb: 3 }}>
        <Tab label="Overview" />
        <Tab label="Plans" />
        <Tab label="Documentation" />
        <Tab label="Subscriptions" />
      </Tabs>
      {tab === 0 && <ApiOverview api={api} onApiChanged={(updated: ManagementApi) => { setApi(updated) }} />}
      {tab === 1 && <ApiPlansManager apiId={api.id} />}
      {tab === 2 && <ApiDocsManager apiId={api.id} />}
      {tab === 3 && <ApiSubscriptionsManager apiId={api.id} />}
    </Box>
  )
}
