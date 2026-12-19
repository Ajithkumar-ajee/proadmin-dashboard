import {
  LayoutDashboard,
  Users,
  Package,
  ShoppingCart,
  ChartNoAxesCombined,
  Settings,
  CircleHelp,
  LogOut,
  Rocket,
} from "lucide-react";

import { NavLink } from "react-router-dom";

import "./Sidebar.scss";

const menuItems = [
  {
    name: "Dashboard",
    path: "/",
    icon: LayoutDashboard,
  },
  {
    name: "Users",
    path: "/users",
    icon: Users,
  },
  {
    name: "Products",
    path: "/products",
    icon: Package,
  },
  {
    name: "Orders",
    path: "/orders",
    icon: ShoppingCart,
  },
  {
    name: "Analytics",
    path: "/analytics",
    icon: ChartNoAxesCombined,
  },
  {
    name: "Settings",
    path: "/settings",
    icon: Settings,
  },
];

function Sidebar() {
  return (
    <aside className="sidebar">
      {/* Logo */}
      <div className="sidebar__logo">
        <div className="logo-icon">P</div>
        <h2>ProAdmin</h2>
      </div>

      {/* Navigation */}
      <nav className="sidebar__nav">
        <div className="sidebar__menu">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.name}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  `sidebar__link ${isActive ? "active" : ""}`
                }
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </div>

        {/* Bottom navigation */}
        <div className="sidebar__bottom">
          <NavLink to="/help" className="sidebar__link">
            <CircleHelp size={19} />
            <span>Help & Support</span>
          </NavLink>

          <button className="sidebar__link sidebar__logout">
            <LogOut size={19} />
            <span>Logout</span>
          </button>
        </div>
      </nav>

      {/* Upgrade card */}
      <div className="sidebar__upgrade">
        <Rocket size={25} />

        <h4>Upgrade to Pro</h4>

        <p>Get more features</p>

        <button>Upgrade Now</button>
      </div>
    </aside>
  );
}

export default Sidebar;
