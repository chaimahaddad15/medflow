import Header from "./Components/Header/Header";
import Footer from "./Components/Footer/Footer";
import { Outlet } from "react-router-dom";

const Layout = () => (
  <div className="text-[#1d4d85] app min-w-[280px] min-h-screen bg-background">
    <Header />
    <Outlet />
    <Footer />
  </div>
);

export default Layout;
