import Login from "../pages/auth/login";
import Signup from "../pages/auth/signup";

const authRoutes = {
  path: "/",
  element: <Login />,
  children: [
    {
      index: true,
      element: <Login />,
    },
    {
      path: "login",
      element: <Login />,
    },
    {
      path: "signup",
      element: <Signup />,
    },
  ],
};

export default authRoutes;
