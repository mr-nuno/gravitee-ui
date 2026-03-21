import { createBrowserRouter, Navigate } from 'react-router'
import { ProtectedRoute } from './ProtectedRoute.tsx'
import { AppLayout } from '@components/layout/AppLayout.tsx'
import { LoginPage } from '@pages/login/LoginPage.tsx'
import { CatalogPage } from '@pages/catalog/CatalogPage.tsx'
import { ApiDetailPage } from '@pages/api-detail/ApiDetailPage.tsx'
import { ApplicationsPage } from '@pages/applications/ApplicationsPage.tsx'
import { ApplicationDetailPage } from '@pages/application-detail/ApplicationDetailPage.tsx'
import { SubscriptionsPage } from '@pages/subscriptions/SubscriptionsPage.tsx'
import { ProfilePage } from '@pages/profile/ProfilePage.tsx'
import { HomePage } from '@pages/home/HomePage.tsx'
import { ManagementApiListPage } from '@pages/management/api-list/ManagementApiListPage.tsx'
import { ApiImportPage } from '@pages/management/api-import/ApiImportPage.tsx'
import { ManagementApiDetailPage } from '@pages/management/api-detail/ManagementApiDetailPage.tsx'
import { SubscriptionApprovalsPage } from '@pages/management/subscription-approvals/SubscriptionApprovalsPage.tsx'

export const router = createBrowserRouter([
  {
    path: '/login',
    element: <LoginPage />,
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <AppLayout />,
        children: [
          { path: '/', element: <Navigate to="/home" replace /> },
          { path: '/home', element: <HomePage /> },
          { path: '/catalog', element: <CatalogPage /> },
          { path: '/catalog/:apiId', element: <ApiDetailPage /> },
          { path: '/applications', element: <ApplicationsPage /> },
          { path: '/applications/:applicationId', element: <ApplicationDetailPage /> },
          { path: '/subscriptions', element: <SubscriptionsPage /> },
          { path: '/profile', element: <ProfilePage /> },
          { path: '/management/apis', element: <ManagementApiListPage /> },
          { path: '/management/apis/import', element: <ApiImportPage /> },
          { path: '/management/apis/:apiId', element: <ManagementApiDetailPage /> },
          { path: '/management/subscription-approvals', element: <SubscriptionApprovalsPage /> },
        ],
      },
    ],
  },
])
