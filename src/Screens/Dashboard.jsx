import React from 'react';
import Drawer from '../Components/Drawer';
import { Outlet } from 'react-router-dom';
import './Dashboard.css';

export default function Dashboard() {
  return (
    <div className="dashboard-container">
      <Drawer />
      <main className="dashboard-main MuiMainOverride">
        <div className="toolbar-spacer" />
        <Outlet />
      </main>
    </div>
  );
}
