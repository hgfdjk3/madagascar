import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { HomePage } from './pages/Home.page';
import { SearchResultsPage } from './pages/SearchResults.page';
import { RepositoryStatusPage } from './pages/RepositoryStatus.page';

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
    path: '/status',
    element: <RepositoryStatusPage />,
  },
]);

export function Router() {
  return <RouterProvider router={router} />;
}
