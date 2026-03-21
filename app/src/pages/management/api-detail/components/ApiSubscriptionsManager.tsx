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
  List,
  ListItem,
  ListItemText,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import { managementSubscriptionService } from '@services'
import type { ManagementSubscription } from '@types'

interface ApiSubscriptionsManagerProps {
  apiId: string
}

export const ApiSubscriptionsManager = ({ apiId }: ApiSubscriptionsManagerProps) => {
  const [subscriptions, setSubscriptions] = useState<ManagementSubscription[]>([])
  const [loading, setLoading] = useState(true)
  const [rejectTarget, setRejectTarget] = useState<string | null>(null)
  const [rejectReason, setRejectReason] = useState('')

  const loadSubscriptions = () => {
    setLoading(true)
    managementSubscriptionService.fetchMgmtSubscriptions({ api: apiId }).subscribe({
      next: ({ data }) => { setSubscriptions(data); setLoading(false) },
      error: () => { setLoading(false) },
    })
  }

  useEffect(() => {
    loadSubscriptions()
  }, [apiId])

  const handleApprove = (id: string) => {
    managementSubscriptionService.approveSubscription(id).subscribe({
      next: () => { loadSubscriptions() },
    })
  }

  const handleReject = () => {
    if (!rejectTarget) { return }
    managementSubscriptionService.rejectSubscription(rejectTarget, rejectReason || undefined).subscribe({
      next: () => { setRejectTarget(null); setRejectReason(''); loadSubscriptions() },
    })
  }

  if (loading)
  {
    return <CircularProgress size={24} />
  }

  return (
    <Box>
      <List disablePadding>
        {subscriptions.map((sub) => (
          <ListItem
            key={sub.id}
            divider
            secondaryAction={
              sub.status === 'PENDING' ? (
                <Stack direction="row" spacing={1}>
                  <Button size="small" variant="outlined" color="success" onClick={() => { handleApprove(sub.id) }}>
                    Approve
                  </Button>
                  <Button size="small" variant="outlined" color="error" onClick={() => { setRejectTarget(sub.id) }}>
                    Reject
                  </Button>
                </Stack>
              ) : null
            }
          >
            <ListItemText primary={sub.application} secondary={sub.plan} />
            <Chip label={sub.status} size="small" sx={{ mr: 2 }} />
          </ListItem>
        ))}
        {subscriptions.length === 0 && (
          <Typography variant="body2" color="text.secondary" sx={{ py: 2 }}>
            No subscriptions for this API.
          </Typography>
        )}
      </List>

      <Dialog open={!!rejectTarget} onClose={() => { setRejectTarget(null); setRejectReason('') }} maxWidth="xs" fullWidth>
        <DialogTitle>Reject Subscription</DialogTitle>
        <DialogContent sx={{ pt: 2 }}>
          <TextField
            label="Reason (optional)"
            value={rejectReason}
            onChange={(e) => { setRejectReason(e.target.value) }}
            fullWidth
            multiline
            rows={3}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => { setRejectTarget(null); setRejectReason('') }}>Cancel</Button>
          <Button variant="contained" color="error" onClick={handleReject}>
            Reject
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}
