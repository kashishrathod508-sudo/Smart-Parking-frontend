import { Outlet } from "react-router-dom";
import Header from "../components/UserNavbar";
import Footer from "../components/Footer";
import { useState } from "react";

const MainLayout = () => {
   const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <>
      <Header
       isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
       />

      <main>
        <Outlet />   {/* 🔥 THIS IS NESTED ROUTING */}
      </main>

      <Footer/>
    </>
  );
};

export default MainLayout;