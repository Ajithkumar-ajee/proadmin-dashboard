import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

import "./RevenueChart.scss";

const revenueData = [
  {
    week: "Week 1",
    thisMonth: 100000,
    lastMonth: 70000,
  },
  {
    week: "Week 2",
    thisMonth: 180000,
    lastMonth: 140000,
  },
  {
    week: "Week 3",
    thisMonth: 170000,
    lastMonth: 130000,
  },
  {
    week: "Week 4",
    thisMonth: 250000,
    lastMonth: 190000,
  },
  {
    week: "Week 5",
    thisMonth: 320000,
    lastMonth: 260000,
  },
];

function RevenueChart() {
  return (
    <div className="revenue-chart">
      <div className="revenue-chart__header">
        <div>
          <h3>Revenue Overview</h3>
          <p>Monthly revenue comparison</p>
        </div>
      </div>

      <div className="revenue-chart__content">
        <ResponsiveContainer width="100%" height={300}>
          <LineChart
            data={revenueData}
            margin={{
              top: 15,
              right: 15,
              left: 5,
              bottom: 5,
            }}
          >
            <CartesianGrid
              stroke="#E5E7EB"
              strokeDasharray="4 4"
              vertical={false}
            />

            <XAxis
              dataKey="week"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#64748B", fontSize: 12 }}
            />

            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#64748B", fontSize: 12 }}
              tickFormatter={(value) => `${value / 1000}K`}
            />

            <Tooltip
              formatter={(value) => `₹${value.toLocaleString("en-IN")}`}
              contentStyle={{
                borderRadius: "10px",
                border: "1px solid #E5E7EB",
                fontFamily: "Montserrat",
              }}
            />

            <Legend verticalAlign="top" align="right" height={40} />

            <Line
              type="monotone"
              dataKey="thisMonth"
              name="This Month"
              stroke="#635BFF"
              strokeWidth={3}
              dot={{ r: 4 }}
              activeDot={{ r: 6 }}
            />

            <Line
              type="monotone"
              dataKey="lastMonth"
              name="Last Month"
              stroke="#B69CFF"
              strokeWidth={3}
              dot={{ r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default RevenueChart;
