import { useEffect } from 'react'
import {
  Box,
  Button,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material'
import { subscriptionService } from '@services'
import { useObservable } from '@hooks'
import { StatusChip } from '@components/shared/StatusChip.tsx'
import { LoadingSpinner } from '@components/shared/LoadingSpinner.tsx'
import { EmptyState } from '@components/shared/EmptyState.tsx'

interface ApplicationSubscriptionsProps {
  applicationId: string
}

export const ApplicationSubscriptions = ({ applicationId }: ApplicationSubscriptionsProps) => {
  const subscriptions = useObservable(subscriptionService.subscriptions$, [])
  const loading = useObservable(subscriptionService.subscriptionsLoading$, false)

  useEffect(() => {
    const sub = subscriptionService.fetchSubscriptions({ applicationId }).subscribe()
    return () => { sub.unsubscribe() }
  }, [applicationId])

  const handleClose = (subscriptionId: string) => {
    subscriptionService.closeSubscription(subscriptionId).subscribe({
      next: () => {
        subscriptionService.fetchSubscriptions({ applicationId }).subscribe()
      },
    })
  }

  if (loading) {
    return <LoadingSpinner />
  }

  if (subscriptions.length === 0) {
    return <EmptyState message="No subscriptions for this application." />
  }

  return (
    <Box sx={{ mt: 2 }}>
      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell>API</TableCell>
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
                <Typography variant="body2" noWrap>{sub.api}</Typography>
              </TableCell>
              <TableCell>{sub.plan}</TableCell>
              <TableCell><StatusChip status={sub.status} /></TableCell>
              <TableCell>
                {sub.created_at ? new Date(sub.created_at).toLocaleDateString() : '—'}
              </TableCell>
              <TableCell>
                {sub.status === 'ACCEPTED' && (
                  <Button
                    size="small"
                    color="error"
                    onClick={() => { handleClose(sub.id) }}
                  >
                    Close
                  </Button>
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Box>
  )
}
