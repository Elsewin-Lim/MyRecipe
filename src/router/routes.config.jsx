import { lazy } from 'react';
import { Navigate } from 'react-router';
import { navLinks } from '../config/nav';
import { reorderBy } from '../utils/reorderBy';

const pages = import.meta.glob('../App/**/*.jsx');

export const routeList = Object.keys(pages)
  .map((filePath) => {
    const segments = filePath
      .replace(/^\.\.\/App/, '')
      .replace(/\.jsx$/, '')
      .split('/')
      .filter(Boolean);

    if (segments.length < 2) return null;

    if (segments[segments.length - 1] === segments[segments.length - 2]) {
      segments.pop();
    }

    const Component = lazy(pages[filePath]);

    return {
      path: '/' + segments.join('/'),
      element: <Component />,
    };
  })
  .filter(Boolean);

export const customRoutes = [
  { path: '/', element: <Navigate to="/MyRecipe" replace /> },
  ...reorderBy(
    routeList,
    navLinks.map((link) => link.path),
    (route) => route.path
  ),
  { path: '*', element: <div>Page Not Found</div> },
];
