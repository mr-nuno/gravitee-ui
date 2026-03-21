import { Box, Typography } from '@mui/material'
import InboxIcon from '@mui/icons-material/Inbox'

interface EmptyStateProps {
  message: string
}

export const EmptyState = ({ message }: EmptyStateProps) => (
  <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', py: 8, color: 'text.disabled' }}>
    <InboxIcon sx={{ fontSize: 48, mb: 1 }} />
    <Typography variant="body1">{message}</Typography>
  </Box>
)
