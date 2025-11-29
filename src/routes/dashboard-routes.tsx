import { lazy } from "react";
import DashboardLayout from "../layout/dashboard.layout";
// pages
const DashboardHome = lazy(() => import("../pages/dashboard/home"));
const ProductsPage = lazy(() => import("../pages/dashboard/products"));

const dashboardRoutes = {
  path: "dashboard",
  element: <DashboardLayout />,
  children: [
    // Dashboard Home Page
    {
      index: true,
      element: <DashboardHome />,
    },
    // Dashboard Home Page
    {
      path: "home",
      element: <DashboardHome />,
    },
    // Dashboard Settings Page
    {
      path: "products",
      element: <ProductsPage />,
    },
  ],
};

export default dashboardRoutes;
