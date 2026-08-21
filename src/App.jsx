import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './pages/Home';
import Timer from './pages/Timer';
import CatchMe from './pages/CatchMe';

const router = createBrowserRouter([
  { path: '/', element: <Home /> },
  { path: '/timer', element: <Timer /> },
  { path: '/catch-me', element: <CatchMe /> },
]);

function App() {

  return (
      <RouterProvider router={router} />
  );
}

export default App;
