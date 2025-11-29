import { Outlet } from "react-router";
import Sidebar from "../components/dashboard/sidebar";
import Header from "../components/dashboard/header";

const DashboardLayout = () => {
  return (
    <>
      <Header />
      <Sidebar />
      <main>
        <Outlet />
      </main>
    </>
  );
};

export default DashboardLayout;
