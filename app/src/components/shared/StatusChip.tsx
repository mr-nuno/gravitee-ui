import { Chip } from '@mui/material'
import type { SubscriptionStatus } from '@types'

type ChipColor = 'success' | 'warning' | 'default' | 'error' | 'primary'

const statusColor: Record<SubscriptionStatus, ChipColor> = {
  ACCEPTED: 'success',
  PENDING: 'warning',
  CLOSED: 'default',
  REJECTED: 'error',
  PAUSED: 'primary',
}

interface StatusChipProps {
  status: SubscriptionStatus
}

export const StatusChip = ({ status }: StatusChipProps) => (
  <Chip label={status} color={statusColor[status]} size="small" />
)
