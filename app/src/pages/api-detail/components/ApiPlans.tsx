import { useEffect, useState } from 'react'
import { Box, Card, CardContent, Chip, Stack, Typography } from '@mui/material'
import { apiService } from '@services'
import type { Plan } from '@types'
import { LoadingSpinner } from '@components/shared/LoadingSpinner.tsx'
import { EmptyState } from '@components/shared/EmptyState.tsx'

interface ApiPlansProps {
  apiId: string
}

export const ApiPlans = ({ apiId }: ApiPlansProps) => {
  const [plans, setPlans] = useState<Plan[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    const sub = apiService.fetchApiPlans(apiId).subscribe({
      next: ({ data }) => {
        setPlans(data.data)
        setLoading(false)
      },
      error: () => { setLoading(false) },
    })
    return () => { sub.unsubscribe() }
  }, [apiId])

  if (loading) {
    return <LoadingSpinner />
  }

  if (plans.length === 0) {
    return <EmptyState message="No plans available." />
  }

  return (
    <Stack spacing={2} sx={{ mt: 2 }}>
      {plans.map((plan) => (
        <Card key={plan.id} variant="outlined">
          <CardContent>
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Typography variant="subtitle1" fontWeight={600}>{plan.name}</Typography>
              <Box sx={{ display: 'flex', gap: 1 }}>
                <Chip label={plan.security} size="small" color="primary" variant="outlined" />
                <Chip label={plan.validation} size="small" />
              </Box>
            </Stack>
            {plan.description && (
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                {plan.description}
              </Typography>
            )}
          </CardContent>
        </Card>
      ))}
    </Stack>
  )
}
