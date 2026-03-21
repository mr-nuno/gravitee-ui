import { useRef, useState } from 'react'
import { useNavigate } from 'react-router'
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Paper,
  Tab,
  Tabs,
  TextField,
  Typography,
} from '@mui/material'
import UploadFileIcon from '@mui/icons-material/UploadFile'
import LinkIcon from '@mui/icons-material/Link'
import { managementApiService } from '@services'

export const ApiImportPage = () => {
  const navigate = useNavigate()
  const [tab, setTab] = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [url, setUrl] = useState('')
  const [urlError, setUrlError] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) { return }

    const reader = new FileReader()
    reader.onload = () => {
      const content = reader.result as string
      setLoading(true)
      setError(null)
      managementApiService.importApiFromFile(content).subscribe({
        next: ({ data }) => {
          void navigate(`/management/apis/${data.id}?imported=true`)
        },
        error: () => {
          setError('Failed to import API from file.')
          setLoading(false)
        },
      })
    }
    reader.readAsText(file)
  }

  const handleUrlImport = () => {
    try
    {
      new URL(url)
    }
    catch
    {
      setUrlError('Please enter a valid URL.')
      return
    }
    setUrlError(null)
    setLoading(true)
    setError(null)
    managementApiService.importApiFromUrl({ payload: url }).subscribe({
      next: ({ data }) => {
        void navigate(`/management/apis/${data.id}?imported=true`)
      },
      error: () => {
        setError('Failed to import API from URL.')
        setLoading(false)
      },
    })
  }

  return (
    <Box maxWidth={640}>
      <Typography variant="h5" fontWeight={600} mb={3}>Import API</Typography>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      <Paper variant="outlined" sx={{ p: 3 }}>
        <Tabs value={tab} onChange={(_, v: number) => { setTab(v) }} sx={{ mb: 3 }}>
          <Tab label="File" icon={<UploadFileIcon />} iconPosition="start" />
          <Tab label="URL" icon={<LinkIcon />} iconPosition="start" />
        </Tabs>
        {tab === 0 && (
          <Box>
            <Typography variant="body2" color="text.secondary" mb={2}>
              Upload an OpenAPI (.json, .yaml, .yml) or AsyncAPI specification file.
            </Typography>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json,.yaml,.yml"
              style={{ display: 'none' }}
              onChange={handleFileChange}
            />
            <Button
              variant="contained"
              startIcon={loading ? <CircularProgress size={18} color="inherit" /> : <UploadFileIcon />}
              disabled={loading}
              onClick={() => { fileInputRef.current?.click() }}
            >
              {loading ? 'Importing...' : 'Choose File'}
            </Button>
          </Box>
        )}
        {tab === 1 && (
          <Box>
            <Typography variant="body2" color="text.secondary" mb={2}>
              Import from a publicly accessible OpenAPI or AsyncAPI specification URL.
            </Typography>
            <TextField
              label="Specification URL"
              placeholder="https://example.com/api/openapi.json"
              fullWidth
              value={url}
              onChange={(e) => { setUrl(e.target.value) }}
              error={!!urlError}
              helperText={urlError}
              sx={{ mb: 2 }}
            />
            <Button
              variant="contained"
              startIcon={loading ? <CircularProgress size={18} color="inherit" /> : <LinkIcon />}
              disabled={loading || !url}
              onClick={handleUrlImport}
            >
              {loading ? 'Importing...' : 'Import'}
            </Button>
          </Box>
        )}
      </Paper>
    </Box>
  )
}
