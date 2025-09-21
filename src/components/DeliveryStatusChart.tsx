import React from "react";
import { Pie } from "react-chartjs-2";
import { Chart, ArcElement, Tooltip, Legend } from "chart.js";
Chart.register(ArcElement, Tooltip, Legend);

export default function DeliveryStatusChart() {
  const data = {
    labels: ["On-time", "Late"],
    datasets: [
      {
        label: "Deliveries",
        data: [80, 20],
        backgroundColor: ["#4caf50", "#f44336"],
      },
    ],
  };
  return <div style={{ width: 350, maxWidth: "100%" }}><Pie data={data} /></div>;
}
