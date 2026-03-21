import { Divider, Drawer, List, ListItemButton, ListItemIcon, ListItemText, Toolbar, Typography } from '@mui/material'
import { NavLink, useLocation } from 'react-router'
import HomeIcon from '@mui/icons-material/Home'
import GridViewIcon from '@mui/icons-material/GridView'
import AppsIcon from '@mui/icons-material/Apps'
import LayersIcon from '@mui/icons-material/Layers'
import PersonIcon from '@mui/icons-material/Person'
import ApiIcon from '@mui/icons-material/Api'
import PendingActionsIcon from '@mui/icons-material/PendingActions'

interface SidebarProps {
  width: number
}

const navItems = [
  { to: '/home', label: 'Home', icon: <HomeIcon /> },
  { to: '/catalog', label: 'API Catalog', icon: <GridViewIcon /> },
  { to: '/applications', label: 'Applications', icon: <AppsIcon /> },
  { to: '/subscriptions', label: 'Subscriptions', icon: <LayersIcon /> },
  { to: '/profile', label: 'Profile', icon: <PersonIcon /> },
]

const managementNavItems = [
  { to: '/management/apis', label: 'APIs', icon: <ApiIcon /> },
  { to: '/management/subscription-approvals', label: 'Approvals', icon: <PendingActionsIcon /> },
]

export const Sidebar = ({ width }: SidebarProps) => {
  const location = useLocation()

  return (
    <Drawer
      variant="permanent"
      sx={{
        width,
        flexShrink: 0,
        '& .MuiDrawer-paper': { width, boxSizing: 'border-box' },
      }}
    >
      <Toolbar>
        <Typography variant="h6" fontWeight={700} noWrap>
          Gravitee UI
        </Typography>
      </Toolbar>
      <List disablePadding>
        {navItems.map(({ to, label, icon }) => (
          <ListItemButton
            key={to}
            component={NavLink}
            to={to}
            selected={location.pathname.startsWith(to)}
            sx={{ mx: 1, borderRadius: 1, mb: 0.5 }}
          >
            <ListItemIcon sx={{ minWidth: 36 }}>{icon}</ListItemIcon>
            <ListItemText primary={label} />
          </ListItemButton>
        ))}
      </List>
      <Divider sx={{ my: 1 }} />
      <Typography variant="caption" color="text.disabled" sx={{ px: 2, textTransform: 'uppercase', mb: 0.5 }}>
        Management
      </Typography>
      <List disablePadding>
        {managementNavItems.map(({ to, label, icon }) => (
          <ListItemButton
            key={to}
            component={NavLink}
            to={to}
            selected={location.pathname.startsWith(to)}
            sx={{ mx: 1, borderRadius: 1, mb: 0.5 }}
          >
            <ListItemIcon sx={{ minWidth: 36 }}>{icon}</ListItemIcon>
            <ListItemText primary={label} />
          </ListItemButton>
        ))}
      </List>
    </Drawer>
  )
}
