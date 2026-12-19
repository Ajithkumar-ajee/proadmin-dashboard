import {
  UserPlus,
  ShoppingCart,
  CreditCard,
  Package,
  ArrowRight,
} from "lucide-react";

import "./RecentActivity.scss";

const activities = [
  {
    id: 1,
    title: "New user registered",
    description: "Rahul Sharma",
    time: "2 min ago",
    icon: UserPlus,
    color: "#2563EB",
    bgColor: "#DBEAFE",
  },
  {
    id: 2,
    title: "New order placed",
    description: "Order #5847 · ₹2,499",
    time: "5 min ago",
    icon: ShoppingCart,
    color: "#16A34A",
    bgColor: "#DCFCE7",
  },
  {
    id: 3,
    title: "Payment received",
    description: "₹1,999 via UPI",
    time: "8 min ago",
    icon: CreditCard,
    color: "#9333EA",
    bgColor: "#F3E8FF",
  },
  {
    id: 4,
    title: "New product added",
    description: "Wireless Earbuds",
    time: "10 min ago",
    icon: Package,
    color: "#EA580C",
    bgColor: "#FFEDD5",
  },
];

function RecentActivity() {
  return (
    <div className="recent-activity">
      <div className="recent-activity__header">
        <h3>Recent Activity</h3>

        <button>
          View all
          <ArrowRight size={14} />
        </button>
      </div>

      <div className="recent-activity__list">
        {activities.map((activity) => {
          const Icon = activity.icon;

          return (
            <div className="recent-activity__item" key={activity.id}>
              <div
                className="recent-activity__icon"
                style={{
                  color: activity.color,
                  backgroundColor: activity.bgColor,
                }}
              >
                <Icon size={19} />
              </div>

              <div className="recent-activity__details">
                <h4>{activity.title}</h4>
                <p>{activity.description}</p>
              </div>

              <span className="recent-activity__time">{activity.time}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default RecentActivity;
