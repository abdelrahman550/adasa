import { createBrowserRouter, RouterProvider } from 'react-router';
import BlogPage from './Pages/BlogPage';
import Layout from './Pages/Layout';
import MainPage from './Pages/MainPage';
import ArticlePage from './Pages/ArticlePage';
import NotFound from './NotFound';

export default function App() {

  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        { index: true, element: <MainPage /> },
        { path: "BlogPage", element: <BlogPage /> },
        { path: "article/:id", element: <ArticlePage /> },
      ]
    },
    { path: "*", element: <NotFound /> }
  ]);

  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}
