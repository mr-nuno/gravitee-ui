import axios from 'axios'

export const apiClient = axios.create({
  baseURL: import.meta.env['VITE_API_BASE_URL'] as string,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
})

let xsrfToken: string | null = null

// Capture X-Xsrf-Token from every response and send it back on mutating requests.
// Gravitee returns the token UUID in the x-xsrf-token response header and requires
// it as X-Xsrf-Token request header on all state-changing requests.
apiClient.interceptors.request.use((config) => {
  if (xsrfToken) {
    const method = config.method?.toLowerCase() ?? ''
    if (['post', 'put', 'patch', 'delete'].includes(method)) {
      config.headers['X-Xsrf-Token'] = xsrfToken
    }
  }
  return config
})

apiClient.interceptors.response.use(
  (response) => {
    const token = response.headers['x-xsrf-token'] as string | undefined
    if (token) {
      xsrfToken = token
    }
    return response
  },
  (error: unknown) => {
    if (axios.isAxiosError(error)) {
      const token = error.response?.headers['x-xsrf-token'] as string | undefined
      if (token) {
        xsrfToken = token
      }
      if (error.response?.status === 401) {
        window.dispatchEvent(new CustomEvent('auth:unauthorized'))
      }
    }
    return Promise.reject(error)
  },
)

// Prime the XSRF token by making an anonymous GET request.
// This must be called before any mutating request (e.g. login).
export const primeXsrfToken = () =>
  apiClient.get('/apis', { params: { size: 1 } })
