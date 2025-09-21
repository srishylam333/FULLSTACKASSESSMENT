import React from "react";
import FuelCostChart from "../components/FuelCostChart";
import DeliveryStatusChart from "../components/DeliveryStatusChart";

export default function Dashboard() {
  return (
    <div>
      <h1>Dashboard</h1>
      {/* KPIs placeholder */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 24 }}>
        <FuelCostChart />
        <DeliveryStatusChart />
      </div>
    </div>
  );
}
