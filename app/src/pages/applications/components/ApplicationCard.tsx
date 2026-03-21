import { Card, CardActionArea, CardContent, Chip, Stack, Typography } from '@mui/material'
import { useNavigate } from 'react-router'
import type { Application } from '@types'

interface ApplicationCardProps {
  application: Application
}

export const ApplicationCard = ({ application }: ApplicationCardProps) => {
  const navigate = useNavigate()

  return (
    <Card variant="outlined">
      <CardActionArea onClick={() => { void navigate(`/applications/${application.id}`) }}>
        <CardContent>
          <Stack direction="row" justifyContent="space-between" alignItems="center" mb={1}>
            <Typography variant="subtitle1" fontWeight={600} noWrap>
              {application.name}
            </Typography>
            {application.applicationType && (
              <Chip label={application.applicationType} size="small" />
            )}
          </Stack>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}
          >
            {application.description || 'No description provided.'}
          </Typography>
          {application.owner && (
            <Typography variant="caption" color="text.disabled" sx={{ mt: 1, display: 'block' }}>
              Owner: {application.owner.display_name ?? application.owner.email}
            </Typography>
          )}
        </CardContent>
      </CardActionArea>
    </Card>
  )
}
