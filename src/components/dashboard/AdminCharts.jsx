import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

export default function AdminCharts({ data }) {

  const pieData = [
    { name: "Users", value: data.userCount },
    { name: "Orders", value: data.ordersCount },
    { name: "Order Items", value: data.orderItemsCount },
    { name: "Restaurants", value: data.restaurantCount }
  ];

  const COLORS = ["#4F46E5", "#F59E0B", "#10B981", "#EF4444"];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

      {/* PIE CHART */}
      <div className="bg-white p-4 rounded-xl shadow">
        <h2 className="text-lg font-bold mb-2">App Distribution</h2>
        <ResponsiveContainer width="100%" height={250}>
          <PieChart>
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              outerRadius={80}
              dataKey="value"
              label
            >
              {pieData.map((entry, index) => (
                <Cell key={index} fill={COLORS[index]} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* BAR CHART */}
      <div className="bg-white border-none p-4 rounded-xl shadow">
        <h2 className="text-lg font-bold mb-2">Counts Comparison</h2>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={pieData}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="value" fill="#6366F1" />
          </BarChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
}
