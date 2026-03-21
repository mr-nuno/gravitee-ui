# Gravitee UI

A custom developer portal and management UI for [Gravitee APIM](https://www.gravitee.io/), built with React, MUI v6, and RxJS.

Combines two personas in a single app:

- **Consumer portal** — browse the API catalog, create applications, subscribe to APIs, and manage subscriptions
- **Publisher management** — import OpenAPI/AsyncAPI specs, define plans, deploy to the gateway, publish to the catalog, and approve subscription requests

---

## Stack

| Layer | Choice |
|---|---|
| UI framework | React 18 + TypeScript (strict) |
| Component library | MUI v6 (light/dark, full theming) |
| State / reactivity | RxJS `BehaviorSubject` + custom `useObservable` hook |
| HTTP client | Axios (with XSRF double-submit interceptors) |
| Routing | React Router v7 |
| Build | Vite |
| Container | Docker multi-stage — build once, configure at runtime via nginx + env vars |

---

## Project structure

```
gravitee-ui/
├── app/                        # Vite + React application
│   └── src/
│       ├── components/         # Shared layout and UI components
│       ├── hooks/              # Custom React hooks (useObservable, useAuth, …)
│       ├── pages/
│       │   ├── home/           # Landing page + GitHub Actions guide
│       │   ├── catalog/        # API catalog (consumer)
│       │   ├── api-detail/     # API details, docs, plans, subscribe
│       │   ├── applications/   # Application management (consumer)
│       │   ├── subscriptions/  # Subscription list (consumer)
│       │   ├── profile/        # User profile
│       │   └── management/     # Publisher section
│       │       ├── api-list/           # All managed APIs
│       │       ├── api-import/         # Import from file or URL
│       │       ├── api-detail/         # Overview, plans, docs, subscriptions
│       │       └── subscription-approvals/
│       ├── services/           # Axios clients + RxJS service layer
│       ├── store/              # Auth state (BehaviorSubject + localStorage)
│       ├── types/              # Shared TypeScript interfaces
│       └── router/             # React Router config + ProtectedRoute
├── Dockerfile                  # Multi-stage build (node → nginx)
├── docker-compose.yml
├── nginx.conf.template         # Runtime env-var substitution via envsubst
└── docker-entrypoint.sh
```

---

## Auth & XSRF

Gravitee uses cookie-based session auth with a double-submit XSRF token pattern:

1. **Login** — `POST /portal/.../auth/login` with `Authorization: Basic …` → server sets `Auth-Graviteeio-APIM` cookie (HttpOnly)
2. **XSRF priming** — any GET response returns an `x-xsrf-token: <UUID>` response header
3. **Mutating requests** — POST/PUT/PATCH/DELETE must include that UUID as the `X-Xsrf-Token` request header

Both the Portal and Management Axios clients handle this automatically via interceptors. Because the login itself is a POST, `primeXsrfToken()` / `primeManagementXsrfToken()` are called once before login to obtain a token from a safe GET.

---

## Getting started (local dev)

### Prerequisites

- Node 22+
- A running Gravitee APIM instance

### Setup

```bash
# 1. Install dependencies
cd app
npm install

# 2. Configure your APIM target
cp ../.env.local.example .env.local
# Edit .env.local — set DEV_APIM_URL=https://your-apim-host

# 3. Start the dev server
npm run dev
```

The Vite dev server proxies `/portal/*` and `/management/*` to your APIM instance, so no CORS issues during development.

---

## Docker

The image is built once and configured at runtime via environment variables. There are no environment-specific builds.

```bash
# Build
docker build -t gravitee-ui .

# Run — pass your APIM URL at container start
docker run -p 3000:80 \
  -e APIM_URL=https://apim.example.com \
  -e APIM_HOST=apim.example.com \
  gravitee-ui
```

Or with Compose (edit `docker-compose.yml` to set your APIM URL):

```bash
docker compose up
```

---

## Automating API publishing with GitHub Actions

You can push an OpenAPI spec and have it automatically imported and deployed to Gravitee — no portal login required.

### 1. Configure repository secrets and variables

| Name | Type | Description |
|---|---|---|
| `GRAVITEE_USER` | Secret | Management API username |
| `GRAVITEE_PASSWORD` | Secret | Management API password |
| `GRAVITEE_URL` | Variable | Base URL of your APIM instance |
| `API_NAME` | Variable | Name of the API in Gravitee (for ID lookup on updates) |

### 2. Create the workflow

Add `.github/workflows/publish-api.yml` to your API repository:

```yaml
name: Publish API to Gravitee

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

      - name: Login & capture session cookie
        id: auth
        run: |
          RESPONSE=$(curl -si -X POST \
            "${{ vars.GRAVITEE_URL }}/management/organizations/DEFAULT/environments/DEFAULT/user/login" \
            -H "Authorization: Basic $(echo -n '${{ secrets.GRAVITEE_USER }}:${{ secrets.GRAVITEE_PASSWORD }}' | base64)" \
            -H "Content-Type: application/json")
          COOKIE=$(echo "$RESPONSE" | grep -i set-cookie | grep Auth-Graviteeio \
            | awk -F': ' '{print $2}' | cut -d';' -f1 | tr -d '\r')
          echo "cookie=$COOKIE" >> $GITHUB_OUTPUT

      - name: Get XSRF token
        id: xsrf
        run: |
          XSRF=$(curl -si \
            "${{ vars.GRAVITEE_URL }}/management/organizations/DEFAULT/environments/DEFAULT/apis" \
            -H "Cookie: ${{ steps.auth.outputs.cookie }}" \
            | grep -i x-xsrf-token | awk '{print $2}' | tr -d '\r')
          echo "token=$XSRF" >> $GITHUB_OUTPUT

      - name: Import API spec
        run: |
          curl -f -X POST \
            "${{ vars.GRAVITEE_URL }}/management/organizations/DEFAULT/environments/DEFAULT/apis/import/swagger" \
            -H "Cookie: ${{ steps.auth.outputs.cookie }}" \
            -H "X-Xsrf-Token: ${{ steps.xsrf.outputs.token }}" \
            -H "Content-Type: text/plain" \
            --data-binary @openapi.yaml

      - name: Deploy to gateway
        run: |
          API_ID=$(curl -s \
            "${{ vars.GRAVITEE_URL }}/management/organizations/DEFAULT/environments/DEFAULT/apis" \
            -H "Cookie: ${{ steps.auth.outputs.cookie }}" \
            | jq -r '.[] | select(.name=="${{ vars.API_NAME }}") | .id')

          curl -f -X POST \
            "${{ vars.GRAVITEE_URL }}/management/organizations/DEFAULT/environments/DEFAULT/apis/$API_ID/deploy" \
            -H "Cookie: ${{ steps.auth.outputs.cookie }}" \
            -H "X-Xsrf-Token: ${{ steps.xsrf.outputs.token }}"
```

> **Note:** `POST /apis/import/swagger` creates a new API each run if no match exists. For updates, look up the existing API ID by name and use `PUT /apis/{apiId}` instead.

The portal's **Home** page also contains this guide with copy-to-clipboard code blocks.

---

## Management features

| Feature | Route |
|---|---|
| API list with lifecycle + gateway state | `/management/apis` |
| Import from OpenAPI/AsyncAPI file or URL | `/management/apis/import` |
| API detail — overview, plans, docs, subscriptions | `/management/apis/:apiId` |
| Global pending subscription approvals | `/management/subscription-approvals` |

## Consumer features

| Feature | Route |
|---|---|
| API catalog with search and filters | `/catalog` |
| API detail — docs, plans, subscribe | `/catalog/:apiId` |
| Application management | `/applications` |
| Subscription list | `/subscriptions` |
| User profile | `/profile` |
