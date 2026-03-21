import { useEffect, useState } from 'react'
import { Box, Divider, Rating, Stack, Typography } from '@mui/material'
import { apiService } from '@services'
import type { Rating as ApiRating } from '@types'
import { LoadingSpinner } from '@components/shared/LoadingSpinner.tsx'
import { EmptyState } from '@components/shared/EmptyState.tsx'

interface ApiRatingsProps {
  apiId: string
}

export const ApiRatings = ({ apiId }: ApiRatingsProps) => {
  const [ratings, setRatings] = useState<ApiRating[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    const sub = apiService.fetchApiRatings(apiId).subscribe({
      next: ({ data }) => {
        setRatings(data.data)
        setLoading(false)
      },
      error: () => { setLoading(false) },
    })
    return () => { sub.unsubscribe() }
  }, [apiId])

  if (loading) {
    return <LoadingSpinner />
  }

  if (ratings.length === 0) {
    return <EmptyState message="No ratings yet." />
  }

  return (
    <Stack spacing={0} sx={{ mt: 2 }}>
      {ratings.map((rating, index) => (
        <Box key={rating.id}>
          {index > 0 && <Divider />}
          <Box sx={{ py: 2 }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Typography variant="subtitle2">
                {rating.author?.display_name ?? 'Anonymous'}
              </Typography>
              <Rating value={rating.value} size="small" readOnly />
            </Stack>
            <Typography variant="subtitle1" fontWeight={600} gutterBottom>{rating.title}</Typography>
            <Typography variant="body2" color="text.secondary">{rating.comment}</Typography>
          </Box>
        </Box>
      ))}
    </Stack>
  )
}
