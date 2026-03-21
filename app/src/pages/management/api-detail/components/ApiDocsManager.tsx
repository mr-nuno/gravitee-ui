import { useEffect, useState } from 'react'
import {
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  FormControlLabel,
  InputLabel,
  List,
  ListItem,
  ListItemText,
  MenuItem,
  Select,
  Switch,
  TextField,
  Typography,
} from '@mui/material'
import AddIcon from '@mui/icons-material/Add'
import { managementPageService } from '@services'
import type { ManagementPage, MgmtPageType } from '@types'

interface ApiDocsManagerProps {
  apiId: string
}

export const ApiDocsManager = ({ apiId }: ApiDocsManagerProps) => {
  const [pages, setPages] = useState<ManagementPage[]>([])
  const [loading, setLoading] = useState(true)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [name, setName] = useState('')
  const [type, setType] = useState<MgmtPageType>('MARKDOWN')
  const [content, setContent] = useState('')
  const [saving, setSaving] = useState(false)

  const loadPages = () => {
    setLoading(true)
    managementPageService.fetchMgmtPages(apiId).subscribe({
      next: ({ data }) => { setPages(data); setLoading(false) },
      error: () => { setLoading(false) },
    })
  }

  useEffect(() => {
    loadPages()
  }, [apiId])

  const handleCreate = () => {
    setSaving(true)
    managementPageService.createMgmtPage(apiId, { name, type, content, published: false }).subscribe({
      next: () => { setDialogOpen(false); resetForm(); loadPages() },
      error: () => { setSaving(false) },
    })
  }

  const handleTogglePublished = (page: ManagementPage) => {
    managementPageService.updatePagePublished(apiId, page.id, !page.published).subscribe({
      next: () => { loadPages() },
    })
  }

  const resetForm = () => {
    setName('')
    setType('MARKDOWN')
    setContent('')
    setSaving(false)
  }

  if (loading)
  {
    return <CircularProgress size={24} />
  }

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 2 }}>
        <Button size="small" variant="outlined" startIcon={<AddIcon />} onClick={() => { setDialogOpen(true) }}>
          Add Page
        </Button>
      </Box>
      <List disablePadding>
        {pages.map((page) => (
          <ListItem
            key={page.id}
            divider
            secondaryAction={
              <FormControlLabel
                control={
                  <Switch
                    checked={page.published}
                    onChange={() => { handleTogglePublished(page) }}
                    size="small"
                  />
                }
                label="Published"
              />
            }
          >
            <ListItemText primary={page.name} secondary={page.type} />
          </ListItem>
        ))}
        {pages.length === 0 && (
          <Typography variant="body2" color="text.secondary" sx={{ py: 2 }}>
            No documentation pages yet.
          </Typography>
        )}
      </List>

      <Dialog open={dialogOpen} onClose={() => { setDialogOpen(false); resetForm() }} maxWidth="sm" fullWidth>
        <DialogTitle>Add Documentation Page</DialogTitle>
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 2 }}>
          <TextField
            label="Name"
            value={name}
            onChange={(e) => { setName(e.target.value) }}
            fullWidth
            autoFocus
          />
          <FormControl fullWidth>
            <InputLabel>Type</InputLabel>
            <Select<MgmtPageType>
              value={type}
              label="Type"
              onChange={(e) => { setType(e.target.value as MgmtPageType) }}
            >
              <MenuItem value="MARKDOWN">Markdown</MenuItem>
              <MenuItem value="SWAGGER">Swagger (OpenAPI)</MenuItem>
              <MenuItem value="ASYNCAPI">AsyncAPI</MenuItem>
            </Select>
          </FormControl>
          <TextField
            label="Content"
            value={content}
            onChange={(e) => { setContent(e.target.value) }}
            fullWidth
            multiline
            rows={6}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => { setDialogOpen(false); resetForm() }}>Cancel</Button>
          <Button
            variant="contained"
            disabled={!name || saving}
            onClick={handleCreate}
          >
            {saving ? <CircularProgress size={18} /> : 'Add'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}
