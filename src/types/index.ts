export type ChartData = {
  labels: string[];
  datasets: {
    label: string;
    data: number[];
    backgroundColor?: string;
    borderColor?: string;
    borderWidth?: number;
  }[];
};

export interface Route {
  path: string;
  component: React.FC;
  exact?: boolean;
}