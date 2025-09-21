import React from 'react';
import { Chart } from 'react-chartjs-2';

interface ChartComponentProps {
  data: {
    labels: string[];
    datasets: {
      label: string;
      data: number[];
      backgroundColor: string[];
    }[];
  };
}

const ChartComponent: React.FC<ChartComponentProps> = ({ data }) => {
  return <Chart type="bar" data={data} />;
};

export default ChartComponent;