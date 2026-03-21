import { useState } from 'react'
import { AppBar, Box, IconButton, Toolbar, Tooltip, Typography, Button, Menu, MenuItem, ListItemText } from '@mui/material'
import LogoutIcon from '@mui/icons-material/Logout'
import KeyboardArrowDownRoundedIcon from '@mui/icons-material/KeyboardArrowDownRounded'
import WbSunnyRoundedIcon from '@mui/icons-material/WbSunnyRounded'
import NightsStayRoundedIcon from '@mui/icons-material/NightsStayRounded'
import ComputerRoundedIcon from '@mui/icons-material/ComputerRounded'
import CheckIcon from '@mui/icons-material/Check'
import { useAuthState, useLogout } from '@hooks'
import { useThemeContext, type ThemeSetting } from '@theme'

export const Header = () => {
  const { user } = useAuthState()
  const { logout } = useLogout()
  
  const { themeSetting, setThemeSetting } = useThemeContext()
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)

  const handleOpenMenu = (event: React.MouseEvent<HTMLElement>) => setAnchorEl(event.currentTarget)
  const handleCloseMenu = () => setAnchorEl(null)

  const handleSelect = (setting: ThemeSetting) => {
    setThemeSetting(setting)
    handleCloseMenu()
  }

  return (
    <AppBar position="static" color="default" elevation={1}>
      <Toolbar>
        <Box sx={{ flexGrow: 1 }} />
        
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Tooltip title="Theme settings">
            <Button 
              onClick={handleOpenMenu} 
              sx={{ 
                height: 40, px: 2, pl: 1.5, borderRadius: '20px', mr: 3,
                bgcolor: (theme) => theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.05)' : '#ffffff', 
                color: 'text.primary',
                boxShadow: (theme) => theme.palette.mode === 'dark' ? '0 4px 12px rgba(0,0,0,0.2)' : '0 2px 8px rgba(0,0,0,0.08)', 
                border: (theme) => `1px solid ${theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'}`,
                textTransform: 'none', fontWeight: 600,
                '&:hover': { bgcolor: (theme) => theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.02)' } 
              }}
              startIcon={
                themeSetting === 'light' ? <WbSunnyRoundedIcon sx={{ color: '#FCD34D' }} /> : 
                themeSetting === 'dark' ? <NightsStayRoundedIcon sx={{ color: '#6366F1' }} /> : 
                <ComputerRoundedIcon sx={{ color: 'text.secondary' }} />
              }
              endIcon={<KeyboardArrowDownRoundedIcon sx={{ color: 'text.secondary', ml: -0.5 }} />}
            >
              {themeSetting === 'light' ? 'Light' : themeSetting === 'dark' ? 'Dark' : 'System'}
            </Button>
          </Tooltip>
          <Menu 
            anchorEl={anchorEl} 
            open={Boolean(anchorEl)} 
            onClose={handleCloseMenu} 
            anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }} 
            transformOrigin={{ vertical: 'top', horizontal: 'right' }}
            slotProps={{
              paper: {
                elevation: 0,
                sx: {
                  mt: 1.5, minWidth: 180, borderRadius: 3,
                  bgcolor: (theme) => theme.palette.mode === 'dark' ? 'rgba(17, 24, 39, 0.8)' : 'rgba(255, 255, 255, 0.9)',
                  backdropFilter: 'blur(12px)',
                  border: (theme) => `1px solid ${theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)'}`,
                  boxShadow: (theme) => theme.palette.mode === 'dark' ? '0 10px 40px rgba(0,0,0,0.5)' : '0 10px 40px rgba(0,0,0,0.1)',
                  '& .MuiMenuItem-root': {
                    borderRadius: 2, mx: 1, my: 0.5, px: 2, py: 1.2, gap: 1.5,
                    '&:hover': { bgcolor: (theme) => theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)' }
                  }
                },
              }
            }}
          >
            <MenuItem onClick={() => handleSelect('light')} selected={themeSetting === 'light'}>
              <WbSunnyRoundedIcon sx={{ color: '#FCD34D' }} />
              <ListItemText primaryTypographyProps={{ fontWeight: 600 }}>Light</ListItemText>
              {themeSetting === 'light' && <CheckIcon fontSize="small" sx={{ ml: 'auto', color: 'primary.main' }} />}
            </MenuItem>
            <MenuItem onClick={() => handleSelect('dark')} selected={themeSetting === 'dark'}>
              <NightsStayRoundedIcon sx={{ color: '#6366F1' }} />
              <ListItemText primaryTypographyProps={{ fontWeight: 600 }}>Dark</ListItemText>
              {themeSetting === 'dark' && <CheckIcon fontSize="small" sx={{ ml: 'auto', color: 'primary.main' }} />}
            </MenuItem>
            <MenuItem onClick={() => handleSelect('system')} selected={themeSetting === 'system'}>
              <ComputerRoundedIcon sx={{ color: 'text.secondary' }} />
              <ListItemText primaryTypographyProps={{ fontWeight: 600 }}>System</ListItemText>
              {themeSetting === 'system' && <CheckIcon fontSize="small" sx={{ ml: 'auto', color: 'primary.main' }} />}
            </MenuItem>
          </Menu>

          <Typography variant="body2" sx={{ mr: 2 }}>
            {user?.display_name ?? user?.email ?? ''}
          </Typography>
          <Tooltip title="Sign out">
            <IconButton onClick={logout} size="small">
              <LogoutIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </Box>
      </Toolbar>
    </AppBar>
  )
}
