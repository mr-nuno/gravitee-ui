import { Box, Button, Chip, Divider, Stack, Typography } from '@mui/material'
import { managementApiService } from '@services'
import type { ManagementApi } from '@types'

interface ApiOverviewProps {
  api: ManagementApi
  onApiChanged: (api: ManagementApi) => void
}

const lifecycleColor = (state: string) => {
  if (state === 'PUBLISHED') { return 'success' }
  if (state === 'DEPRECATED') { return 'warning' }
  return 'default'
}

export const ApiOverview = ({ api, onApiChanged }: ApiOverviewProps) => {
  const handleLifecycle = (action: string) => {
    managementApiService.apiLifecycleAction(api.id, action).subscribe({
      next: ({ data }) => { onApiChanged(data) },
    })
  }

  const handleDeploy = () => {
    managementApiService.deployApi(api.id).subscribe()
  }

  return (
    <Box>
      <Stack direction="row" spacing={1} mb={2}>
        <Chip
          label={api.lifecycle_state}
          size="small"
          color={lifecycleColor(api.lifecycle_state) as 'success' | 'warning' | 'default'}
        />
        <Chip
          label={api.state}
          size="small"
          color={api.state === 'STARTED' ? 'success' : 'default'}
        />
      </Stack>
      {api.description && (
        <Typography variant="body2" color="text.secondary" mb={2}>
          {api.description}
        </Typography>
      )}
      <Divider sx={{ my: 2 }} />
      <Stack direction="row" spacing={1} flexWrap="wrap">
        <Button variant="outlined" size="small" onClick={handleDeploy}>
          Deploy
        </Button>
        {api.state === 'STOPPED' ? (
          <Button variant="outlined" size="small" color="success" onClick={() => { handleLifecycle('START') }}>
            Start
          </Button>
        ) : (
          <Button variant="outlined" size="small" color="warning" onClick={() => { handleLifecycle('STOP') }}>
            Stop
          </Button>
        )}
        {api.lifecycle_state === 'PUBLISHED' ? (
          <Button variant="outlined" size="small" onClick={() => { handleLifecycle('UNPUBLISH') }}>
            Unpublish
          </Button>
        ) : (
          <Button variant="contained" size="small" color="primary" onClick={() => { handleLifecycle('PUBLISH') }}>
            Publish
          </Button>
        )}
        {api.lifecycle_state !== 'DEPRECATED' && (
          <Button variant="outlined" size="small" color="error" onClick={() => { handleLifecycle('DEPRECATE') }}>
            Deprecate
          </Button>
        )}
      </Stack>
    </Box>
  )
}
