import { useEffect, useState } from 'react'
import {
  Box,
  Button,
  Chip,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  InputLabel,
  List,
  ListItem,
  ListItemText,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import AddIcon from '@mui/icons-material/Add'
import { managementPlanService } from '@services'
import type { ManagementPlan, MgmtPlanSecurity, MgmtPlanValidation } from '@types'

interface ApiPlansManagerProps {
  apiId: string
}

const planStatusColor = (status: string) => {
  if (status === 'PUBLISHED') { return 'success' }
  if (status === 'DEPRECATED') { return 'warning' }
  if (status === 'CLOSED') { return 'error' }
  return 'default'
}

export const ApiPlansManager = ({ apiId }: ApiPlansManagerProps) => {
  const [plans, setPlans] = useState<ManagementPlan[]>([])
  const [loading, setLoading] = useState(true)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [name, setName] = useState('')
  const [security, setSecurity] = useState<MgmtPlanSecurity>('API_KEY')
  const [validation, setValidation] = useState<MgmtPlanValidation>('AUTO')
  const [saving, setSaving] = useState(false)

  const loadPlans = () => {
    setLoading(true)
    managementPlanService.fetchMgmtPlans(apiId).subscribe({
      next: ({ data }) => { setPlans(data); setLoading(false) },
      error: () => { setLoading(false) },
    })
  }

  useEffect(() => {
    loadPlans()
  }, [apiId])

  const handleCreate = () => {
    setSaving(true)
    managementPlanService.createMgmtPlan(apiId, { name, security, validation }).subscribe({
      next: () => { setDialogOpen(false); resetForm(); loadPlans() },
      error: () => { setSaving(false) },
    })
  }

  const handlePlanAction = (planId: string, action: string) => {
    managementPlanService.planAction(apiId, planId, action).subscribe({
      next: () => { loadPlans() },
    })
  }

  const resetForm = () => {
    setName('')
    setSecurity('API_KEY')
    setValidation('AUTO')
    setSaving(false)
  }

  if (loading)
  {
    return <CircularProgress size={24} />
  }

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 2 }}>
        <Button size="small" variant="outlined" startIcon={<AddIcon />} onClick={() => { setDialogOpen(true) }}>
          Create Plan
        </Button>
      </Box>
      <List disablePadding>
        {plans.map((plan) => (
          <ListItem
            key={plan.id}
            divider
            secondaryAction={
              <Stack direction="row" spacing={1}>
                {plan.status === 'STAGING' && (
                  <Button size="small" variant="outlined" color="primary" onClick={() => { handlePlanAction(plan.id, 'PUBLISH') }}>
                    Publish
                  </Button>
                )}
                {plan.status === 'PUBLISHED' && (
                  <>
                    <Button size="small" variant="outlined" color="warning" onClick={() => { handlePlanAction(plan.id, 'DEPRECATE') }}>
                      Deprecate
                    </Button>
                    <Button size="small" variant="outlined" color="error" onClick={() => { handlePlanAction(plan.id, 'CLOSE') }}>
                      Close
                    </Button>
                  </>
                )}
              </Stack>
            }
          >
            <ListItemText
              primary={plan.name}
              secondary={`${plan.security} · ${plan.validation}`}
            />
            <Chip
              label={plan.status}
              size="small"
              color={planStatusColor(plan.status) as 'success' | 'warning' | 'error' | 'default'}
              sx={{ mr: 2 }}
            />
          </ListItem>
        ))}
        {plans.length === 0 && (
          <Typography variant="body2" color="text.secondary" sx={{ py: 2 }}>
            No plans yet. Create one to allow subscriptions.
          </Typography>
        )}
      </List>

      <Dialog open={dialogOpen} onClose={() => { setDialogOpen(false); resetForm() }} maxWidth="xs" fullWidth>
        <DialogTitle>Create Plan</DialogTitle>
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 2 }}>
          <TextField
            label="Name"
            value={name}
            onChange={(e) => { setName(e.target.value) }}
            fullWidth
            autoFocus
          />
          <FormControl fullWidth>
            <InputLabel>Security</InputLabel>
            <Select<MgmtPlanSecurity>
              value={security}
              label="Security"
              onChange={(e) => { setSecurity(e.target.value as MgmtPlanSecurity) }}
            >
              <MenuItem value="API_KEY">API Key</MenuItem>
              <MenuItem value="KEYLESS">Keyless</MenuItem>
              <MenuItem value="JWT">JWT</MenuItem>
              <MenuItem value="OAUTH2">OAuth2</MenuItem>
            </Select>
          </FormControl>
          <FormControl fullWidth>
            <InputLabel>Validation</InputLabel>
            <Select<MgmtPlanValidation>
              value={validation}
              label="Validation"
              onChange={(e) => { setValidation(e.target.value as MgmtPlanValidation) }}
            >
              <MenuItem value="AUTO">Auto</MenuItem>
              <MenuItem value="MANUAL">Manual</MenuItem>
            </Select>
          </FormControl>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => { setDialogOpen(false); resetForm() }}>Cancel</Button>
          <Button
            variant="contained"
            disabled={!name || saving}
            onClick={handleCreate}
          >
            {saving ? <CircularProgress size={18} /> : 'Create'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}
