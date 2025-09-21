import React from "react";
import { Bar } from "react-chartjs-2";
import { Chart, BarElement, CategoryScale, LinearScale } from "chart.js";
Chart.register(BarElement, CategoryScale, LinearScale);

export default function FuelCostChart() {
  const data = {
    labels: ["Diesel", "Petrol", "EV"],
    datasets: [
      {
        label: "Fuel Cost Breakdown",
        data: [1200, 900, 400],
        backgroundColor: ["#36a2eb", "#ff6384", "#4bc0c0"],
      },
    ],
  };
  return <div style={{ width: 350, maxWidth: "100%" }}><Bar data={data} /></div>;
}
