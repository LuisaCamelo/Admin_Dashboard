import { useState } from "react";
import "./Dashboard.css";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer
} from "recharts";

function Dashboard() {
  const monthlyData = [
    { name: "Ene", sales: 4000 },
    { name: "Feb", sales: 3000 },
    { name: "Mar", sales: 5000 },
    { name: "Abr", sales: 4780 },
    { name: "May", sales: 5890 },
    { name: "Jun", sales: 4390 },
  ];

  const weeklyData = [
    { name: "Lun", sales: 200 },
    { name: "Mar", sales: 200 },
    { name: "Mie", sales: 600 },
    { name: "Jue", sales: 500 },
    { name: "Vie", sales: 100 },
    { name: "Sab", sales: 200 },
    { name: "Dom", sales: 100 },
  ];

  const [chartType, setChartType] = useState("monthly");
  const data = chartType === "monthly" ? monthlyData : weeklyData;

  return (
    <div className="dashboard-container">
      <main className="main-content">
        <header className="topbar">
          <h1>Panel Ventas</h1>
        </header>

        <div className="cards">
          <div className="card">
            <h3>Usuarios</h3>
            <p>1,245</p>
          </div>

          <div className="card">
            <h3>Ventas</h3>
            <p>$8,430</p>
          </div>

          <div className="card">
            <h3>Pedidos</h3>
            <p>320</p>
          </div>
        </div>

        <div className="chart-container">
          <div className="chart-header">
            <h3>Ventas</h3>

            <select
              onChange={(e) => setChartType(e.target.value)}
              value={chartType}
            >
              <option value="monthly">Mensual</option>
              <option value="weekly">Semanal</option>
            </select>
          </div>

          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="sales"
                stroke="#4f3fa3"
                strokeWidth={3}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </main>
    </div>
    
  );
}

export default Dashboard;
