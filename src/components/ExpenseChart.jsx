import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Legend);

export default function ExpenseChart({ data }) {
  const chartData = {
    labels: data.labels,
    datasets: [
      {
        label: "Spending",
        data: data.values,
        borderColor: "#005eff",
        backgroundColor: "rgba(0,94,255,0.1)",
        fill: true,
        tension: 0.4,
        pointBorderColor: "#c13074",
        pointBackgroundColor: "#c13074",
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: { legend: { display: false } },
    scales: {
      y: { ticks: { color: "#333" }, grid: { color: "rgba(0,0,0,0.05)" } },
      x: { ticks: { color: "#333" }, grid: { display: false } },
    },
  };

  return <Line data={chartData} options={options} />;
}