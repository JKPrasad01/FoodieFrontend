import { useEffect, useState } from "react";
import apiClient from "../../api/apiClient";
import AdminCharts from "../../components/dashboard/AdminCharts";

export default function AdminDashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    apiClient.get("/dashboard/admin")
      .then(res => setData(res.data))
      .catch(err => console.log(err));
  }, []);

  if (!data) return <p>Loading...</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>
      <AdminCharts data={data} />
    </div>
  );
}
