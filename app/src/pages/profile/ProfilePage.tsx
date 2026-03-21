import { Avatar, Box, Card, CardContent, Divider, List, ListItem, ListItemText, Typography } from '@mui/material'
import { useUser, useNotifications, useAuthState } from '@hooks'
import { PageHeader } from '@components/shared/PageHeader.tsx'
import { LoadingSpinner } from '@components/shared/LoadingSpinner.tsx'
import { EmptyState } from '@components/shared/EmptyState.tsx'

export const ProfilePage = () => {
  const { user } = useUser()
  const { notifications } = useNotifications()
  const authState = useAuthState()

  const displayUser = user ?? authState.user

  if (!displayUser) {
    return <LoadingSpinner />
  }

  return (
    <div>
      <PageHeader title="Profile" />
      <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
        <Card variant="outlined" sx={{ minWidth: 280 }}>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
              <Avatar sx={{ width: 56, height: 56 }}>
                {(displayUser.display_name ?? displayUser.email ?? '?')[0]?.toUpperCase()}
              </Avatar>
              <Box>
                <Typography variant="subtitle1" fontWeight={600}>
                  {displayUser.display_name ?? '—'}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {displayUser.email ?? '—'}
                </Typography>
              </Box>
            </Box>
            <Divider />
            <List dense disablePadding>
              {displayUser.first_name && (
                <ListItem disableGutters>
                  <ListItemText primary="First name" secondary={displayUser.first_name} />
                </ListItem>
              )}
              {displayUser.last_name && (
                <ListItem disableGutters>
                  <ListItemText primary="Last name" secondary={displayUser.last_name} />
                </ListItem>
              )}
            </List>
          </CardContent>
        </Card>

        <Card variant="outlined" sx={{ flex: 1, minWidth: 280 }}>
          <CardContent>
            <Typography variant="subtitle1" fontWeight={600} gutterBottom>
              Notifications
            </Typography>
            {notifications.length === 0 ? (
              <EmptyState message="No notifications." />
            ) : (
              <List dense disablePadding>
                {notifications.map((n) => (
                  <ListItem key={n.id} disableGutters>
                    <ListItemText
                      primary={n.title}
                      secondary={n.message}
                      primaryTypographyProps={{ fontWeight: n.read ? 'normal' : 600 }}
                    />
                  </ListItem>
                ))}
              </List>
            )}
          </CardContent>
        </Card>
      </Box>
    </div>
  )
}
