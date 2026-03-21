import { useNavigate } from 'react-router'
import {
  Box,
  Button,
  Chip,
  CircularProgress,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material'
import AddIcon from '@mui/icons-material/Add'
import { useMgmtApis } from '@hooks'
import { managementApiService } from '@services'
import type { ManagementApi, MgmtLifecycleAction } from '@types'

const lifecycleColor = (state: string) => {
  if (state === 'PUBLISHED') { return 'success' }
  if (state === 'DEPRECATED') { return 'warning' }
  if (state === 'UNPUBLISHED') { return 'default' }
  return 'info'
}

const gatewayColor = (state: string) => {
  if (state === 'STARTED') { return 'success' }
  return 'default'
}

export const ManagementApiListPage = () => {
  const navigate = useNavigate()
  const { apis, loading, error } = useMgmtApis()

  const handleAction = (e: React.MouseEvent, api: ManagementApi, action: MgmtLifecycleAction) => {
    e.stopPropagation()
    managementApiService.apiLifecycleAction(api.id, action).subscribe({
      next: () => { managementApiService.fetchMgmtApis().subscribe() },
    })
  }

  const handleDeploy = (e: React.MouseEvent, apiId: string) => {
    e.stopPropagation()
    managementApiService.deployApi(apiId).subscribe()
  }

  if (loading)
  {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 8 }}>
        <CircularProgress />
      </Box>
    )
  }

  if (error)
  {
    return <Typography color="error">{error}</Typography>
  }

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h5" fontWeight={600}>Management APIs</Typography>
        <Button variant="contained" startIcon={<AddIcon />} onClick={() => { void navigate('/management/apis/import') }}>
          Import API
        </Button>
      </Box>
      <TableContainer component={Paper} variant="outlined">
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Version</TableCell>
              <TableCell>Lifecycle</TableCell>
              <TableCell>Gateway</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {apis.map((api) => (
              <TableRow
                key={api.id}
                hover
                sx={{ cursor: 'pointer' }}
                onClick={() => { void navigate(`/management/apis/${api.id}`) }}
              >
                <TableCell>{api.name}</TableCell>
                <TableCell>{api.version}</TableCell>
                <TableCell>
                  <Chip label={api.lifecycle_state} size="small" color={lifecycleColor(api.lifecycle_state) as 'success' | 'warning' | 'default' | 'info'} />
                </TableCell>
                <TableCell>
                  <Chip label={api.state} size="small" color={gatewayColor(api.state) as 'success' | 'default'} />
                </TableCell>
                <TableCell align="right">
                  <Box sx={{ display: 'flex', gap: 1, justifyContent: 'flex-end' }}>
                    <Button size="small" variant="outlined" onClick={(e) => { handleDeploy(e, api.id) }}>
                      Deploy
                    </Button>
                    {api.state === 'STOPPED' ? (
                      <Button size="small" variant="outlined" color="success" onClick={(e) => { handleAction(e, api, 'START') }}>
                        Start
                      </Button>
                    ) : (
                      <Button size="small" variant="outlined" color="warning" onClick={(e) => { handleAction(e, api, 'STOP') }}>
                        Stop
                      </Button>
                    )}
                    {api.lifecycle_state === 'PUBLISHED' ? (
                      <Button size="small" variant="outlined" onClick={(e) => { handleAction(e, api, 'UNPUBLISH') }}>
                        Unpublish
                      </Button>
                    ) : (
                      <Button size="small" variant="outlined" color="primary" onClick={(e) => { handleAction(e, api, 'PUBLISH') }}>
                        Publish
                      </Button>
                    )}
                  </Box>
                </TableCell>
              </TableRow>
            ))}
            {apis.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} align="center" sx={{ py: 4, color: 'text.secondary' }}>
                  No APIs found. Import one to get started.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  )
}
