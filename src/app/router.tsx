import { createBrowserRouter } from 'react-router-dom';
import { DashboardPage } from '../pages/DashboardPage';
import { EditorPage } from '../pages/EditorPage';
import { LandingPage } from '../pages/LandingPage';
import { NotFoundPage } from '../pages/NotFoundPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <LandingPage />,
  },
  {
    path: '/resumes',
    element: <DashboardPage />,
  },
  {
    path: '/resumes/new',
    element: <EditorPage />,
  },
  {
    path: '/resumes/:resumeId',
    element: <EditorPage />,
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
]);
