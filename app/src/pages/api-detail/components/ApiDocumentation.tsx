import { useEffect, useState } from 'react'
import { Box, List, ListItemButton, ListItemText, Paper, Typography } from '@mui/material'
import { apiService } from '@services'
import type { Page } from '@types'
import { LoadingSpinner } from '@components/shared/LoadingSpinner.tsx'
import { EmptyState } from '@components/shared/EmptyState.tsx'

interface ApiDocumentationProps {
  apiId: string
}

export const ApiDocumentation = ({ apiId }: ApiDocumentationProps) => {
  const [pages, setPages] = useState<Page[]>([])
  const [selectedPage, setSelectedPage] = useState<Page | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    const sub = apiService.fetchApiPages(apiId).subscribe({
      next: ({ data }) => {
        const flatPages = data.data.filter((p) => p.type !== 'FOLDER' && p.type !== 'ROOT')
        setPages(flatPages)
        if (flatPages.length > 0) {
          setSelectedPage(flatPages[0] ?? null)
        }
        setLoading(false)
      },
      error: () => { setLoading(false) },
    })
    return () => { sub.unsubscribe() }
  }, [apiId])

  if (loading) {
    return <LoadingSpinner />
  }

  if (pages.length === 0) {
    return <EmptyState message="No documentation available." />
  }

  return (
    <Box sx={{ display: 'flex', gap: 2, mt: 2 }}>
      <List sx={{ width: 200, flexShrink: 0, bgcolor: 'background.paper', borderRadius: 1, border: 1, borderColor: 'divider' }} dense>
        {pages.map((page) => (
          <ListItemButton
            key={page.id}
            selected={selectedPage?.id === page.id}
            onClick={() => { setSelectedPage(page) }}
          >
            <ListItemText primary={page.name} />
          </ListItemButton>
        ))}
      </List>
      <Paper variant="outlined" sx={{ flex: 1, p: 3, minHeight: 300 }}>
        {selectedPage ? (
          <>
            <Typography variant="h6" gutterBottom>{selectedPage.name}</Typography>
            <Typography variant="body2" component="pre" sx={{ whiteSpace: 'pre-wrap', fontFamily: 'inherit' }}>
              {selectedPage.content ?? 'Select a page to view its content.'}
            </Typography>
          </>
        ) : (
          <Typography color="text.secondary">Select a page to view its content.</Typography>
        )}
      </Paper>
    </Box>
  )
}
