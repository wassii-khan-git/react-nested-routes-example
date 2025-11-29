import { lazy } from "react";
import HomeLayout from "../layout/home.layout";
// pages
const HomePage = lazy(() => import("../pages/website/home"));
const AboutPage = lazy(() => import("../pages/website/about"));

// Website Routes
const websiteRoutes = {
  path: "/",
  element: <HomeLayout />,
  children: [
    // Default page
    {
      index: true,
      element: <HomePage />,
    },
    // Home Page
    {
      index: true,
      path: "home",
      element: <HomePage />,
    },
    // about page route
    {
      path: "about",
      element: <AboutPage />,
    },
  ],
};

export default websiteRoutes;
