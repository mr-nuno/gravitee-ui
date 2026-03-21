import { Card, CardActionArea, CardContent, Chip, Rating, Stack, Typography } from '@mui/material'
import { useNavigate } from 'react-router'
import type { Api } from '@types'

interface ApiCardProps {
  api: Api
}

export const ApiCard = ({ api }: ApiCardProps) => {
  const navigate = useNavigate()

  return (
    <Card variant="outlined">
      <CardActionArea onClick={() => { void navigate(`/catalog/${api.id}`) }}>
        <CardContent>
          <Stack direction="row" justifyContent="space-between" alignItems="flex-start" mb={1}>
            <Typography variant="subtitle1" fontWeight={600} noWrap sx={{ flex: 1 }}>
              {api.name}
            </Typography>
            <Chip label={`v${api.version}`} size="small" sx={{ ml: 1, flexShrink: 0 }} />
          </Stack>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}
          >
            {api.description || 'No description provided.'}
          </Typography>
          {api.rating_summary && api.rating_summary.count != null && api.rating_summary.count > 0 && (
            <Stack direction="row" alignItems="center" gap={1} mt={1}>
              <Rating value={api.rating_summary.average ?? 0} precision={0.5} size="small" readOnly />
              <Typography variant="caption" color="text.secondary">
                ({api.rating_summary.count})
              </Typography>
            </Stack>
          )}
        </CardContent>
      </CardActionArea>
    </Card>
  )
}
