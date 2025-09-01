import { createBrowserRouter, Navigate } from "react-router-dom";

// Layouts
import UserLayout from "../layouts/UserLayout";
import AdminLayout from "../layouts/AdminLayout";
import AuthLayout from "../layouts/AuthLayout";
import ContactLayout from "../layouts/ContactLayout";
import AboutLayout from "../layouts/AboutLayout";
import PromoLayout from "../layouts/PromoLayout";

// Pages Login
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";

// Pages Admin
import HomeAdmin from "../pages/admin/HomeAdmin";
import DataKaryawan from "../pages/admin/DataKaryawan";
import AddData from "../pages/admin/actions/AddData";
import EditData from "../pages/admin/actions/editData";
// import ContohData from "../pages/admin/ContohData";

// Pages Home
import Home from "../pages/users/home/Home";

// Pages About
import About from "../pages/users/about/About";

// Pages Contact
import Contact from "../pages/users/contact/Contact";

// Pages Promo
import Promo from "../pages/users/promo/Promo";

const router = createBrowserRouter([
  {
    element: <UserLayout />,
    children: [
      {
        path: "/",
        element: <Navigate to="/id" replace />,
      },
      {
        path: "/id",
        element: <Home />,
      },
    ],
  },
  {
    element: <ContactLayout />,
    children: [
      {
        path: "/contact",
        element: <Contact />,
      },
    ],
  },
  {
    element: <AboutLayout />,
    children: [
      {
        path: "/about",
        element: <About />,
      },
    ],
  },
  {
    element: <PromoLayout />,
    children: [
      {
        path: "/pricing",
        element: <Promo />,
      },
    ],
  },

  {
    element: <AuthLayout />,
    children: [
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/register",
        element: <Register />,
      },
    ],
  },
  {
    path: "/admin",
    element: <AdminLayout />,
    children: [
      {
        index: true,
        element: <HomeAdmin />,
      },
      {
        path: "data-karyawan",
        element: <DataKaryawan />,
      },
    ],
  },
  {
    path: "admin/addData",
    element: <AddData />,
  },
  {
    path: "admin/editData/:id",
    element: <EditData />,
  },
]);

export default router;
