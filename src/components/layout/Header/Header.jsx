import { useState } from "react";

import {
  Search,
  Bell,
  ChevronDown,
  User,
  Settings,
  LogOut,
} from "lucide-react";

import { useLocation } from "react-router-dom";

import "./Header.scss";

const pageTitles = {
  "/": "Dashboard",
  "/users": "Users",
  "/products": "Products",
  "/orders": "Orders",
  "/analytics": "Analytics",
  "/settings": "Settings",
};

function Header() {
  const location = useLocation();

  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const currentPage = pageTitles[location.pathname] || "Page";

  return (
    <header className="header">
      {/* Page title */}
      <div className="header__title">
        <h2>{currentPage}</h2>

        <p>
          Home / <span>{currentPage}</span>
        </p>
      </div>

      {/* Right section */}
      <div className="header__actions">
        {/* Search */}
        <div className="header__search">
          <Search size={18} />

          <input type="text" placeholder="Search anything..." />

          <span>Ctrl K</span>
        </div>

        {/* Notification */}
        <button className="header__notification" aria-label="Notifications">
          <Bell size={20} />
          <span className="notification-dot"></span>
        </button>

        {/* Profile */}
        <div className="header__profile-wrapper">
          <button
            className="header__profile"
            onClick={() => setIsProfileOpen(!isProfileOpen)}
          >
            <div className="profile-avatar">A</div>

            <div className="profile-info">
              <h4>Ajith Kumar</h4>
              <p>Administrator</p>
            </div>

            <ChevronDown size={16} />
          </button>

          {/* Profile dropdown */}
          {isProfileOpen && (
            <div className="profile-dropdown">
              <button>
                <User size={16} />
                My Profile
              </button>

              <button>
                <Settings size={16} />
                Account Settings
              </button>

              <hr />

              <button className="logout">
                <LogOut size={16} />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;
