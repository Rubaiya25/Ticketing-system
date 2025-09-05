import React, { useEffect, useState } from "react";
import { getDailySales } from "@/Api/ticketApi";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const DailySalesCharts = () => {
  const [ticketData, setTicketData] = useState({ labels: [], datasets: [] });
  const [revenueData, setRevenueData] = useState({ labels: [], datasets: [] });
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("tickets"); // tickets or revenue

  const fetchData = async () => {
    try {
      const response = await getDailySales();
      const data = response.data?.data || [];

      const companies = [...new Set(data.map(d => d.company))];
      const dates = [...new Set(data.map(d => d.date))].sort();

      // Consistent color for each company
      const colorMap = companies.reduce((acc, company, idx) => {
        acc[company] = `hsl(${(idx * 360) / companies.length}, 70%, 50%)`;
        return acc;
      }, {});

      const ticketsDatasets = companies.map(company => ({
        label: company,
        data: dates.map(date => {
          const record = data.find(d => d.company === company && d.date === date);
          return record?.ticketsSold || 0;
        }),
        borderColor: colorMap[company],
        backgroundColor: colorMap[company],
        tension: 0.4,
      }));

      const revenueDatasets = companies.map(company => ({
        label: company,
        data: dates.map(date => {
          const record = data.find(d => d.company === company && d.date === date);
          return record?.revenue || 0;
        }),
        borderColor: colorMap[company],
        backgroundColor: colorMap[company],
        tension: 0.4,
      }));

      setTicketData({ labels: dates, datasets: ticketsDatasets });
      setRevenueData({ labels: dates, datasets: revenueDatasets });
      setLoading(false);
    } catch (error) {
      console.error("Error fetching daily sales:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (loading) {
    return <p className="text-center mt-6">Loading charts...</p>;
  }

  return (
    <div className="p-6 space-y-6">
      {/* Tabs */}
      <div className="flex space-x-4 mb-6">
        <button
          className={`px-4 py-2 font-semibold rounded ${activeTab === "tickets" ? "bg-blue-500 text-white" : "bg-gray-200"}`}
          onClick={() => setActiveTab("tickets")}
        >
          Tickets Sold
        </button>
        <button
          className={`px-4 py-2 font-semibold rounded ${activeTab === "revenue" ? "bg-blue-500 text-white" : "bg-gray-200"}`}
          onClick={() => setActiveTab("revenue")}
        >
          Revenue
        </button>
      </div>

      {/* Chart */}
      <div>
        {activeTab === "tickets" ? (
          ticketData.datasets.length > 0 ? (
            <Line
              data={ticketData}
              options={{
                responsive: true,
                plugins: {
                  legend: { position: "top" },
                  title: { display: true, text: "Daily Tickets Sold" },
                },
              }}
            />
          ) : (
            <p>No ticket sales data available.</p>
          )
        ) : revenueData.datasets.length > 0 ? (
          <Line
            data={revenueData}
            options={{
              responsive: true,
              plugins: {
                legend: { position: "top" },
                title: { display: true, text: "Daily Revenue" },
              },
            }}
          />
        ) : (
          <p>No revenue data available.</p>
        )}
      </div>
    </div>
  );
};

export default DailySalesCharts;
