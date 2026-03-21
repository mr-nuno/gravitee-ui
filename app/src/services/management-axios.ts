import axios from 'axios'

export const managementClient = axios.create({
  baseURL: '/management/organizations/DEFAULT/environments/DEFAULT',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
})

let managementXsrfToken: string | null = null

managementClient.interceptors.request.use((config) => {
  if (managementXsrfToken)
  {
    const method = config.method?.toLowerCase() ?? ''
    if (['post', 'put', 'patch', 'delete'].includes(method))
    {
      config.headers['X-Xsrf-Token'] = managementXsrfToken
    }
  }
  return config
})

managementClient.interceptors.response.use(
  (response) => {
    const token = response.headers['x-xsrf-token'] as string | undefined
    if (token)
    {
      managementXsrfToken = token
    }
    return response
  },
  (error: unknown) => {
    if (axios.isAxiosError(error))
    {
      const token = error.response?.headers['x-xsrf-token'] as string | undefined
      if (token)
      {
        managementXsrfToken = token
      }
    }
    return Promise.reject(error)
  },
)

export const primeManagementXsrfToken = () =>
  managementClient.get('/apis', { params: { size: 1 } })
