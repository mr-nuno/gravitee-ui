import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  Paper,
  Button,
} from '@mui/material'
import { subscriptionService } from '@services'
import { useObservable } from '@hooks'
import { useEffect } from 'react'
import { StatusChip } from '@components/shared/StatusChip.tsx'
import { PageHeader } from '@components/shared/PageHeader.tsx'
import { LoadingSpinner } from '@components/shared/LoadingSpinner.tsx'
import { EmptyState } from '@components/shared/EmptyState.tsx'

export const SubscriptionsPage = () => {
  const subscriptions = useObservable(subscriptionService.subscriptions$, [])
  const loading = useObservable(subscriptionService.subscriptionsLoading$, false)

  useEffect(() => {
    const sub = subscriptionService.fetchSubscriptions().subscribe()
    return () => { sub.unsubscribe() }
  }, [])

  const handleClose = (subscriptionId: string) => {
    subscriptionService.closeSubscription(subscriptionId).subscribe({
      next: () => {
        subscriptionService.fetchSubscriptions().subscribe()
      },
    })
  }

  return (
    <div>
      <PageHeader title="Subscriptions" description="Manage your API subscriptions." />
      {loading && <LoadingSpinner />}
      {!loading && subscriptions.length === 0 && <EmptyState message="No subscriptions found." />}
      {!loading && subscriptions.length > 0 && (
        <TableContainer component={Paper} variant="outlined">
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>API</TableCell>
                <TableCell>Application</TableCell>
                <TableCell>Plan</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Created</TableCell>
                <TableCell />
              </TableRow>
            </TableHead>
            <TableBody>
              {subscriptions.map((sub) => (
                <TableRow key={sub.id}>
                  <TableCell>
                    <Typography variant="body2" noWrap sx={{ maxWidth: 180 }}>{sub.api}</Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" noWrap sx={{ maxWidth: 150 }}>{sub.application}</Typography>
                  </TableCell>
                  <TableCell>{sub.plan}</TableCell>
                  <TableCell><StatusChip status={sub.status} /></TableCell>
                  <TableCell>
                    {sub.created_at ? new Date(sub.created_at).toLocaleDateString() : '—'}
                  </TableCell>
                  <TableCell>
                    {sub.status === 'ACCEPTED' && (
                      <Button size="small" color="error" onClick={() => { handleClose(sub.id) }}>
                        Close
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
      <Box />
    </div>
  )
}
