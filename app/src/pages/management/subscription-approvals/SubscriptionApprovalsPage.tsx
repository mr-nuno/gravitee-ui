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
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from '@mui/material'
import { managementSubscriptionService } from '@services'
import type { ManagementSubscription } from '@types'

export const SubscriptionApprovalsPage = () => {
  const [subscriptions, setSubscriptions] = useState<ManagementSubscription[]>([])
  const [loading, setLoading] = useState(true)
  const [rejectTarget, setRejectTarget] = useState<string | null>(null)
  const [rejectReason, setRejectReason] = useState('')

  const loadSubscriptions = () => {
    setLoading(true)
    managementSubscriptionService.fetchMgmtSubscriptions({ status: 'PENDING' }).subscribe({
      next: ({ data }) => { setSubscriptions(data); setLoading(false) },
      error: () => { setLoading(false) },
    })
  }

  useEffect(() => {
    loadSubscriptions()
  }, [])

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
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 8 }}>
        <CircularProgress />
      </Box>
    )
  }

  return (
    <Box>
      <Typography variant="h5" fontWeight={600} mb={3}>Pending Subscription Approvals</Typography>
      <TableContainer component={Paper} variant="outlined">
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Application</TableCell>
              <TableCell>API</TableCell>
              <TableCell>Plan</TableCell>
              <TableCell>Status</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {subscriptions.map((sub) => (
              <TableRow key={sub.id}>
                <TableCell>{sub.application}</TableCell>
                <TableCell>{sub.api}</TableCell>
                <TableCell>{sub.plan}</TableCell>
                <TableCell>
                  <Chip label={sub.status} size="small" color="warning" />
                </TableCell>
                <TableCell align="right">
                  <Stack direction="row" spacing={1} justifyContent="flex-end">
                    <Button size="small" variant="outlined" color="success" onClick={() => { handleApprove(sub.id) }}>
                      Approve
                    </Button>
                    <Button size="small" variant="outlined" color="error" onClick={() => { setRejectTarget(sub.id) }}>
                      Reject
                    </Button>
                  </Stack>
                </TableCell>
              </TableRow>
            ))}
            {subscriptions.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} align="center" sx={{ py: 4, color: 'text.secondary' }}>
                  No pending subscriptions.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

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
            autoFocus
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
