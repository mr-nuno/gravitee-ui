import { useState } from 'react'
import { useNavigate } from 'react-router'
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  IconButton,
  Paper,
  Stack,
  Step,
  StepContent,
  StepLabel,
  Stepper,
  Tooltip,
  Typography,
  useTheme,
} from '@mui/material'
import GridViewIcon from '@mui/icons-material/GridView'
import AppsIcon from '@mui/icons-material/Apps'
import ApiIcon from '@mui/icons-material/Api'
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch'
import ContentCopyIcon from '@mui/icons-material/ContentCopy'
import CheckIcon from '@mui/icons-material/Check'
import SmartToyIcon from '@mui/icons-material/SmartToy'

const GRAVITEE_URL_PLACEHOLDER = 'https://apim.example.com'

const XSRF_SNIPPET = `# 1. Prime the XSRF token (any GET)
XSRF=$(curl -si \\
  "${GRAVITEE_URL_PLACEHOLDER}/management/organizations/DEFAULT/environments/DEFAULT/apis" \\
  -H "Cookie: Auth-Graviteeio-APIM=Bearer <token>" \\
  | grep -i x-xsrf-token | awk '{print $2}' | tr -d '\\r')`

const IMPORT_SNIPPET = `# 2. Import the OpenAPI spec
curl -X POST \\
  "${GRAVITEE_URL_PLACEHOLDER}/management/organizations/DEFAULT/environments/DEFAULT/apis/import/swagger" \\
  -H "Cookie: Auth-Graviteeio-APIM=Bearer <token>" \\
  -H "X-Xsrf-Token: $XSRF" \\
  -H "Content-Type: text/plain" \\
  --data-binary @openapi.yaml`

const GITHUB_ACTIONS_WORKFLOW = `name: Publish API to Gravitee

on:
  push:
    paths:
      - 'openapi.yaml'
    branches:
      - main

jobs:
  publish-api:
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v4

      - name: Prime XSRF token & get cookie
        id: auth
        run: |
          # Login — captures the Set-Cookie header
          RESPONSE=$(curl -si -X POST \\
            "\${{ vars.GRAVITEE_URL }}/management/organizations/DEFAULT/environments/DEFAULT/user/login" \\
            -H "Authorization: Basic $(echo -n '\${{ secrets.GRAVITEE_USER }}:\${{ secrets.GRAVITEE_PASSWORD }}' | base64)" \\
            -H "Content-Type: application/json")
          COOKIE=$(echo "$RESPONSE" | grep -i set-cookie | grep Auth-Graviteeio | awk -F': ' '{print $2}' | cut -d';' -f1 | tr -d '\\r')
          echo "cookie=$COOKIE" >> $GITHUB_OUTPUT

      - name: Get XSRF token
        id: xsrf
        run: |
          XSRF=$(curl -si \\
            "\${{ vars.GRAVITEE_URL }}/management/organizations/DEFAULT/environments/DEFAULT/apis" \\
            -H "Cookie: \${{ steps.auth.outputs.cookie }}" \\
            | grep -i x-xsrf-token | awk '{print $2}' | tr -d '\\r')
          echo "token=$XSRF" >> $GITHUB_OUTPUT

      - name: Import API spec
        run: |
          curl -f -X POST \\
            "\${{ vars.GRAVITEE_URL }}/management/organizations/DEFAULT/environments/DEFAULT/apis/import/swagger" \\
            -H "Cookie: \${{ steps.auth.outputs.cookie }}" \\
            -H "X-Xsrf-Token: \${{ steps.xsrf.outputs.token }}" \\
            -H "Content-Type: text/plain" \\
            --data-binary @openapi.yaml

      - name: Deploy to gateway
        run: |
          API_ID=$(curl -s \\
            "\${{ vars.GRAVITEE_URL }}/management/organizations/DEFAULT/environments/DEFAULT/apis" \\
            -H "Cookie: \${{ steps.auth.outputs.cookie }}" \\
            | jq -r '.[] | select(.name=="\${{ vars.API_NAME }}") | .id')

          curl -f -X POST \\
            "\${{ vars.GRAVITEE_URL }}/management/organizations/DEFAULT/environments/DEFAULT/apis/$API_ID/deploy" \\
            -H "Cookie: \${{ steps.auth.outputs.cookie }}" \\
            -H "X-Xsrf-Token: \${{ steps.xsrf.outputs.token }}"`

interface CodeBlockProps {
  code: string
  language?: string
}

const CodeBlock = ({ code, language = 'yaml' }: CodeBlockProps) => {
  const theme = useTheme()
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    void navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => { setCopied(false) }, 2000)
  }

  return (
    <Paper
      variant="outlined"
      sx={{
        position: 'relative',
        bgcolor: theme.palette.mode === 'dark' ? 'grey.900' : 'grey.50',
        borderColor: theme.palette.mode === 'dark' ? 'grey.800' : 'grey.300',
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', px: 2, pt: 1, pb: 0.5 }}>
        <Chip label={language} size="small" variant="outlined" sx={{ fontSize: '0.7rem', height: 20 }} />
        <Tooltip title={copied ? 'Copied!' : 'Copy'}>
          <IconButton size="small" onClick={handleCopy}>
            {copied ? <CheckIcon fontSize="small" color="success" /> : <ContentCopyIcon fontSize="small" />}
          </IconButton>
        </Tooltip>
      </Box>
      <Box
        component="pre"
        sx={{
          m: 0,
          px: 2,
          pb: 2,
          pt: 0.5,
          overflowX: 'auto',
          fontFamily: '"JetBrains Mono", "Fira Code", "Cascadia Code", monospace',
          fontSize: '0.78rem',
          lineHeight: 1.6,
          color: theme.palette.mode === 'dark' ? 'grey.100' : 'grey.900',
          whiteSpace: 'pre',
        }}
      >
        {code}
      </Box>
    </Paper>
  )
}

const featureCards = [
  {
    icon: <GridViewIcon color="primary" fontSize="large" />,
    title: 'Browse the Catalog',
    description: 'Discover all published APIs in one place. Filter by category, search by name, and read documentation before subscribing.',
    action: '/catalog',
    label: 'Open Catalog',
  },
  {
    icon: <AppsIcon color="secondary" fontSize="large" />,
    title: 'Manage Applications',
    description: 'Create applications to group your API subscriptions. Each application gets its own API key and usage analytics.',
    action: '/applications',
    label: 'My Applications',
  },
  {
    icon: <ApiIcon sx={{ color: 'success.main' }} fontSize="large" />,
    title: 'Publish APIs',
    description: 'Import your OpenAPI or AsyncAPI specs, define plans, deploy to the gateway, and publish to the catalog.',
    action: '/management/apis',
    label: 'Manage APIs',
  },
  {
    icon: <SmartToyIcon sx={{ color: 'warning.main' }} fontSize="large" />,
    title: 'Automate with CI/CD',
    description: 'Integrate Gravitee into your pipeline. Push a spec, auto-import, deploy, and publish — all from a GitHub Actions workflow.',
    action: '#github-actions',
    label: 'View Guide',
    isAnchor: true,
  },
]

export const HomePage = () => {
  const navigate = useNavigate()
  const theme = useTheme()

  const handleCardAction = (action: string, isAnchor?: boolean) => {
    if (isAnchor)
    {
      document.getElementById('github-actions')?.scrollIntoView({ behavior: 'smooth' })
    }
    else
    {
      void navigate(action)
    }
  }

  return (
    <Box maxWidth={900}>
      {/* Hero */}
      <Box
        sx={{
          mb: 5,
          p: 4,
          borderRadius: 2,
          background: theme.palette.mode === 'dark'
            ? 'linear-gradient(135deg, #1a237e 0%, #004d40 100%)'
            : 'linear-gradient(135deg, #e3f2fd 0%, #e0f2f1 100%)',
          border: '1px solid',
          borderColor: theme.palette.mode === 'dark' ? 'primary.dark' : 'primary.light',
        }}
      >
        <Stack direction="row" alignItems="center" spacing={1} mb={1}>
          <RocketLaunchIcon color="primary" />
          <Typography variant="overline" color="primary" fontWeight={600} letterSpacing={2}>
            Developer Portal
          </Typography>
        </Stack>
        <Typography variant="h4" fontWeight={700} mb={1}>
          Welcome to the API Platform
        </Typography>
        <Typography variant="body1" color="text.secondary" maxWidth={620}>
          A single place to discover, subscribe to, and manage APIs — and for publishers to onboard
          new APIs straight from a CI/CD pipeline. Browse the catalog as a consumer, or use the
          Management section to publish and govern your own APIs.
        </Typography>
      </Box>

      {/* Feature cards */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
          gap: 2,
          mb: 6,
        }}
      >
        {featureCards.map((card) => (
          <Card key={card.title} variant="outlined" sx={{ display: 'flex', flexDirection: 'column' }}>
            <CardContent sx={{ flex: 1 }}>
              <Box mb={1}>{card.icon}</Box>
              <Typography variant="h6" fontWeight={600} mb={0.5}>{card.title}</Typography>
              <Typography variant="body2" color="text.secondary">{card.description}</Typography>
            </CardContent>
            <Box sx={{ px: 2, pb: 2 }}>
              <Button
                size="small"
                variant="outlined"
                onClick={() => { handleCardAction(card.action, card.isAnchor) }}
              >
                {card.label}
              </Button>
            </Box>
          </Card>
        ))}
      </Box>

      <Divider sx={{ mb: 6 }} />

      {/* GitHub Actions guide */}
      <Box id="github-actions">
        <Stack direction="row" alignItems="center" spacing={1.5} mb={1}>
          <SmartToyIcon color="primary" />
          <Typography variant="h5" fontWeight={700}>Automating API Publishing with GitHub Actions</Typography>
        </Stack>
        <Typography variant="body2" color="text.secondary" mb={4}>
          Every time you push an updated OpenAPI spec to your repository, a GitHub Actions workflow can
          automatically import it into Gravitee, deploy it to the gateway, and keep the catalog current —
          with zero manual steps.
        </Typography>

        <Alert severity="info" sx={{ mb: 4 }}>
          <strong>How Gravitee auth works in automation:</strong> The Management API uses cookie-based session
          auth. You log in once per workflow run (Basic auth → cookie), then capture the{' '}
          <code>x-xsrf-token</code> response header from any GET to include as <code>X-Xsrf-Token</code>{' '}
          on all mutating requests (POST/PUT/DELETE).
        </Alert>

        <Stepper orientation="vertical" nonLinear sx={{ mb: 5 }}>
          <Step active>
            <StepLabel>
              <Typography fontWeight={600}>Configure repository secrets and variables</Typography>
            </StepLabel>
            <StepContent>
              <Typography variant="body2" color="text.secondary" mb={2}>
                In your repository go to <strong>Settings → Secrets and variables → Actions</strong> and add:
              </Typography>
              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
                  gap: 1,
                  mb: 2,
                }}
              >
                {[
                  { name: 'GRAVITEE_USER', type: 'Secret', desc: 'Management API username' },
                  { name: 'GRAVITEE_PASSWORD', type: 'Secret', desc: 'Management API password' },
                  { name: 'GRAVITEE_URL', type: 'Variable', desc: 'Base URL e.g. https://apim.example.com' },
                  { name: 'API_NAME', type: 'Variable', desc: 'Name of the API in Gravitee (for lookup)' },
                ].map((item) => (
                  <Paper key={item.name} variant="outlined" sx={{ p: 1.5 }}>
                    <Stack direction="row" spacing={1} alignItems="center" mb={0.5}>
                      <Typography variant="body2" fontFamily="monospace" fontWeight={600}>{item.name}</Typography>
                      <Chip
                        label={item.type}
                        size="small"
                        color={item.type === 'Secret' ? 'error' : 'info'}
                        variant="outlined"
                        sx={{ height: 18, fontSize: '0.65rem' }}
                      />
                    </Stack>
                    <Typography variant="caption" color="text.secondary">{item.desc}</Typography>
                  </Paper>
                ))}
              </Box>
            </StepContent>
          </Step>

          <Step active>
            <StepLabel>
              <Typography fontWeight={600}>Understand the XSRF handshake</Typography>
            </StepLabel>
            <StepContent>
              <Typography variant="body2" color="text.secondary" mb={2}>
                Gravitee requires a two-step token handshake before any mutating request. First do a GET
                to capture the token from the response header, then send it back as a request header.
              </Typography>
              <CodeBlock code={XSRF_SNIPPET} language="bash" />
              <Box mt={1} />
              <CodeBlock code={IMPORT_SNIPPET} language="bash" />
            </StepContent>
          </Step>

          <Step active>
            <StepLabel>
              <Typography fontWeight={600}>Create the workflow file</Typography>
            </StepLabel>
            <StepContent>
              <Typography variant="body2" color="text.secondary" mb={2}>
                Add this file to your repository at{' '}
                <Typography component="span" fontFamily="monospace" fontSize="0.85em">
                  .github/workflows/publish-api.yml
                </Typography>
                . It triggers on any push to <code>openapi.yaml</code> on <code>main</code>.
              </Typography>
              <CodeBlock code={GITHUB_ACTIONS_WORKFLOW} language="yaml" />
            </StepContent>
          </Step>

          <Step active>
            <StepLabel>
              <Typography fontWeight={600}>Verify the result</Typography>
            </StepLabel>
            <StepContent>
              <Typography variant="body2" color="text.secondary" mb={2}>
                After the workflow runs successfully:
              </Typography>
              <Stack spacing={1}>
                {[
                  'The API appears (or is updated) in Management → APIs',
                  'Gateway state shows STARTED — requests are being served',
                  'If lifecycle state is PUBLISHED, the API is visible in the catalog',
                  'Consumers can browse docs and subscribe via their applications',
                ].map((step, i) => (
                  <Stack key={i} direction="row" spacing={1} alignItems="flex-start">
                    <CheckIcon fontSize="small" color="success" sx={{ mt: 0.2, flexShrink: 0 }} />
                    <Typography variant="body2">{step}</Typography>
                  </Stack>
                ))}
              </Stack>
              <Alert severity="warning" sx={{ mt: 2 }}>
                The import endpoint creates a <em>new</em> API each time if no existing API matches.
                For updates, look up the existing API ID by name first and use{' '}
                <code>PUT /apis/{'{apiId}'}</code> instead.
              </Alert>
            </StepContent>
          </Step>
        </Stepper>

        <Alert severity="success">
          <strong>Tip:</strong> Combine this with the Subscription Approvals page to complete the full
          lifecycle — developers subscribe via the portal, you review and approve, and your CI pipeline
          keeps the spec always up to date.
        </Alert>
      </Box>
    </Box>
  )
}
