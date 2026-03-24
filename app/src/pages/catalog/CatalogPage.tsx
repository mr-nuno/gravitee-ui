import { useState, useEffect } from 'react'
import { Grid2 as Grid } from '@mui/material'
import { apiService } from '@services'
import { useObservable } from '@hooks'
import { ApiCard } from './components/ApiCard.tsx'
import { ApiSearchBar } from './components/ApiSearchBar.tsx'
import { PageHeader } from '@components/shared/PageHeader.tsx'
import { LoadingSpinner } from '@components/shared/LoadingSpinner.tsx'
import { EmptyState } from '@components/shared/EmptyState.tsx'

export const CatalogPage = () => {
  const [query, setQuery] = useState('')
  const apis = useObservable(apiService.apis$, [])
  const loading = useObservable(apiService.apisLoading$, false)

  useEffect(() => {
    const sub = query.length > 1
      ? apiService.searchApis(query).subscribe()
      : apiService.fetchApis().subscribe()
    return () => { sub.unsubscribe() }
  }, [query])

  return (
    <div>
      <PageHeader title="API Catalog" description="Browse and discover available APIs." />
      <ApiSearchBar value={query} onChange={setQuery} />
      {loading && <LoadingSpinner />}
      {!loading && apis.length === 0 && <EmptyState message="No APIs found." />}
      {!loading && apis.length > 0 && (
        <Grid container spacing={2} sx={{ mt: 2 }}>
          {apis.map((api) => (
            <Grid key={api.id} size={{ xs: 12, sm: 6, lg: 4 }}>
              <ApiCard api={api} />
            </Grid>
          ))}
        </Grid>
      )}
    </div>
  )
}
