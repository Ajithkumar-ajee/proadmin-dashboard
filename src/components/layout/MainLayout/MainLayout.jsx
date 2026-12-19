import { Outlet } from "react-router-dom";

import Sidebar from "../Sidebar/Sidebar";
import Header from "../Header/Header";

import "./MainLayout.scss";

function MainLayout() {
  return (
    <div className="main-layout">
      {/* Sidebar */}
      <Sidebar />

      {/* Main content area */}
      <div className="main-layout__content">
        {/* Header */}
        <Header />

        {/* Dynamic page content */}
        <main className="main-layout__page">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default MainLayout;
