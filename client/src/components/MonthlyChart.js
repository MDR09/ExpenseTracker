import React from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import './Charts.css';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const MonthlyChart = ({ data, year }) => {
  const monthNames = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
  ];

  // Create an array with all 12 months
  const allMonths = Array.from({ length: 12 }, (_, i) => {
    const monthData = data && Array.isArray(data) ? data.find((d) => d._id?.month === i + 1) : null;
    return {
      month: monthNames[i],
      amount: monthData ? monthData.total : 0,
    };
  });

  const chartData = {
    labels: allMonths.map((m) => m.month),
    datasets: [
      {
        label: 'Monthly Expenses ($)',
        data: allMonths.map((m) => m.amount),
        backgroundColor: [
          'rgba(102, 126, 234, 0.8)',
          'rgba(240, 126, 234, 0.8)',
          'rgba(240, 179, 107, 0.8)',
          'rgba(102, 126, 234, 0.8)',
          'rgba(67, 233, 123, 0.8)',
          'rgba(250, 112, 154, 0.8)',
          'rgba(102, 126, 234, 0.8)',
          'rgba(158, 102, 234, 0.8)',
          'rgba(102, 126, 234, 0.8)',
          'rgba(240, 126, 234, 0.8)',
          'rgba(102, 200, 234, 0.8)',
          'rgba(254, 200, 87, 0.8)',
        ],
        borderColor: [
          'rgba(102, 126, 234, 1)',
          'rgba(240, 126, 234, 1)',
          'rgba(240, 179, 107, 1)',
          'rgba(102, 126, 234, 1)',
          'rgba(67, 233, 123, 1)',
          'rgba(250, 112, 154, 1)',
          'rgba(102, 126, 234, 1)',
          'rgba(158, 102, 234, 1)',
          'rgba(102, 126, 234, 1)',
          'rgba(240, 126, 234, 1)',
          'rgba(102, 200, 234, 1)',
          'rgba(254, 200, 87, 1)',
        ],
        borderWidth: 2,
        borderRadius: 8,
        hoverBackgroundColor: 'rgba(102, 126, 234, 1)',
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        display: true,
        position: 'top',
        labels: {
          font: {
            size: 12,
          },
        },
      },
      tooltip: {
        callbacks: {
          label: function (context) {
            return `$${context.parsed.y.toFixed(2)}`;
          },
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: function (value) {
            return '$' + value.toFixed(0);
          },
        },
      },
    },
  };

  return <Bar data={chartData} options={options} />;
};

export default MonthlyChart;
