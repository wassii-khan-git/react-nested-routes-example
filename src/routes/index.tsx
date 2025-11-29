import { createBrowserRouter } from "react-router";
import dashboardRoutes from "./dashboard-routes";
import websiteRoutes from "./website-routes";
import { isLoggedIn } from "../config";
import authRoutes from "./auth-routes";

const protectedRoutes = [isLoggedIn ? dashboardRoutes : authRoutes];
// Router instance
const router = createBrowserRouter([...protectedRoutes, websiteRoutes]);

export default router;
