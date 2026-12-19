import {
  Users,
  ShoppingCart,
  IndianRupee,
  ChartNoAxesCombined,
} from "lucide-react";

import "./Dashboard.scss";
import StatCard from "../components/common/StatCard/StatCard";
import RevenueChart from "../components/charts/RevenueChart";
import RecentActivity from "../components/common/RecentActivity/RecentActivity";

function Dashboard() {
  const statistics = [
    {
      title: "Total Users",
      value: "12,680",
      percentage: "12.5%",
      icon: Users,
      color: "#2563EB",
      bgColor: "#DBEAFE",
    },
    {
      title: "Total Orders",
      value: "8,450",
      percentage: "8.2%",
      icon: ShoppingCart,
      color: "#16A34A",
      bgColor: "#DCFCE7",
    },
    {
      title: "Total Revenue",
      value: "₹4,25,780",
      percentage: "15.3%",
      icon: IndianRupee,
      color: "#9333EA",
      bgColor: "#F3E8FF",
    },
    {
      title: "Conversion Rate",
      value: "3.8%",
      percentage: "0.4%",
      icon: ChartNoAxesCombined,
      color: "#EA580C",
      bgColor: "#FFEDD5",
    },
  ];

  return (
    <div className="dashboard">
      <div className="dashboard__welcome">
        <h2>Welcome back, Ajith! 👋</h2>
        <p>Here's what's happening with your business today.</p>
      </div>

      <div className="dashboard__stats">
        {statistics.map((item) => (
          <StatCard key={item.title} {...item} />
        ))}
      </div>

      <div className="dashboard__charts">
        <RevenueChart />
        <RecentActivity />
      </div>
    </div>
  );
}

export default Dashboard;
