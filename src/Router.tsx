import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { HomePage } from './pages/Home.page';
import { SearchResultsPage } from './pages/SearchResults.page';
import { RepositoryStatusPage } from './pages/RepositoryStatus.page';
import { CapsulesPage } from './pages/Capsules.page';
import { AlertsPage } from './pages/Alerts.page';

const router = createBrowserRouter([
  {
    path: '/',
    element: <HomePage />,
  },
  {
    path: '/results',
    element: <SearchResultsPage />,
  },
  {
    path: '/capsules',
    element: <CapsulesPage />,
  },
  {
    path: '/alerts',
    element: <AlertsPage />,
  },
  {
    path: '/status',
    element: <RepositoryStatusPage />,
  },
]);

export function Router() {
  return <RouterProvider router={router} />;
}
