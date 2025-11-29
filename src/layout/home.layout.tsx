import { Outlet } from "react-router";
import Header from "../components/website/navbar";
import Footer from "../components/website/footer";

const HomeLayout = () => {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
};

export default HomeLayout;
