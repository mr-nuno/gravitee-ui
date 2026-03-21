import { Box } from '@mui/material'
import { Outlet } from 'react-router'
import { Header } from './Header.tsx'
import { Sidebar } from './Sidebar.tsx'

const SIDEBAR_WIDTH = 220

export const AppLayout = () => (
  <Box sx={{ display: 'flex', height: '100vh' }}>
    <Sidebar width={SIDEBAR_WIDTH} />
    <Box
      component="main"
      sx={{
        flexGrow: 1,
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        ml: `${SIDEBAR_WIDTH}px`,
      }}
    >
      <Header />
      <Box sx={{ flexGrow: 1, overflow: 'auto', p: 3 }}>
        <Outlet />
      </Box>
    </Box>
  </Box>
)
