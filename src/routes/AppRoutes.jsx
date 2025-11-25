import { Navigate } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import LandingPage from "./pages/LandingPage";
import SignUp from "./components/SignUp";
import SignIn from "./pages/signIn/SignIn.jsx";
import CustomerRequestForm from "./components/CustomerRequestForm";
import CustomerRequestList from "./components/CustomerRequestList";

const AppRoutes = [
  {
    path: "/", element: <Navigate to="/landingPage" replace />,
  },
  {
    path: "/landingPage", element: <LandingPage />,
  },
  {
    path: "/dashboard", element: <Dashboard />,
  },
  {
    path: "/signIn", element: <SignIn />,
  },
  {
    path: "/signUp", element: <SignUp />,
  },
  {
    path: "/request-form", element: <CustomerRequestForm />,
  },
  {
    path: "/request-list", element: <CustomerRequestList />,
  },
  {
    path: "*", element: <Navigate to="/landingPage" replace />,
  },
];

export default AppRoutes;