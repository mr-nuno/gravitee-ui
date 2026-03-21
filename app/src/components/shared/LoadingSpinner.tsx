import { Box, CircularProgress } from '@mui/material'

export const LoadingSpinner = () => (
  <Box sx={{ display: 'flex', justifyContent: 'center', py: 6 }}>
    <CircularProgress />
  </Box>
)
