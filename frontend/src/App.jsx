
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from 'react-router-dom';

import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import Activities from './pages/Activities';
import ActivityDetails from './pages/ActivityDetails';
import AddActivity from './pages/AddActivity';
import EditActivity from './pages/EditActivity';
import NotFound from './pages/NotFound';

import ProtectedRoute from './ProtectedRoute';
import Layout from './Layout';
import { useAuth } from './context/AuthContext';

function AppRoutes() {
  const { isAuthenticated } = useAuth();

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            isAuthenticated
              ? <Navigate to="/home" replace />
              : <Login />
          }
        />

        <Route
          path="/register"
          element={
            isAuthenticated
              ? <Navigate to="/home" replace />
              : <Register />
          }
        />

        <Route element={<ProtectedRoute />}>
          <Route element={<Layout />}>
            <Route path="/home" element={<Home />} />

            <Route path="/list" element={<Activities />} />

            <Route
              path="/activities/:id"
              element={<ActivityDetails />}
            />

            <Route
              path="/activities/add"
              element={<AddActivity />}
            />

            <Route
              path="/activities/edit/:id"
              element={<EditActivity />}
            />

            <Route path="*" element={<NotFound />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

function App() {
  return <AppRoutes />;
}

export default App;
