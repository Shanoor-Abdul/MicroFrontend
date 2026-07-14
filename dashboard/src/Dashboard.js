import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import './styles.css';

const data = [
  { name: 'Jan', revenue: 4000 },
  { name: 'Feb', revenue: 3000 },
  { name: 'Mar', revenue: 5000 },
  { name: 'Apr', revenue: 4500 },
  { name: 'May', revenue: 6000 },
  { name: 'Jun', revenue: 5500 }
];

const Dashboard = () => (
  <div className="dashboard">
    <h2>Dashboard</h2>
    <p className="subtitle">This micro-frontend is loaded from the Dashboard remote app.</p>
    
    <div className="stats-grid">
      <div className="stat-card">
        <h3>Total Users</h3>
        <p className="stat-value">12,345</p>
      </div>
      <div className="stat-card">
        <h3>Revenue</h3>
        <p className="stat-value">$45,678</p>
      </div>
      <div className="stat-card">
        <h3>Orders</h3>
        <p className="stat-value">1,234</p>
      </div>
      <div className="stat-card">
        <h3>Growth</h3>
        <p className="stat-value">+18%</p>
      </div>
    </div>

    <div className="chart-card">
      <h3>Revenue Trend</h3>
      <div className="chart-wrapper">
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="revenue" stroke="#667eea" strokeWidth={3} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  </div>
);

export default Dashboard;
