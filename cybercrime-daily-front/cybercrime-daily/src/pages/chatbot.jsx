import React, { useState } from "react";
import { Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";

import ChartDataLabels from "chartjs-plugin-datalabels";

// Register plugins
ChartJS.register(ArcElement, Tooltip, Legend, ChartDataLabels);

export default function CrimeChatbot() {
  const [userInput, setUserInput] = useState("");
  const [response, setResponse] = useState(null);
  const [mode, setMode] = useState("percent");
  const [loading, setLoading] = useState(false);

  // ---------------------------
  // API CALL
  // ---------------------------
  const analyzeCrime = async () => {
    setLoading(true);

    const res = await fetch("http://localhost:5000/api/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        query: userInput,
        mode: mode,
      }),
    });

    const data = await res.json();
    setResponse(data);
    setLoading(false);
  };

  const sendQuery = (e) => {
    e.preventDefault();
    if (!userInput.trim()) return;
    analyzeCrime();
  };

  // ---------------------------
  // RANDOM COLOR GENERATOR
  // ---------------------------
  const randomColor = () =>
    `hsl(${Math.floor(Math.random() * 360)}, 70%, 50%)`;

  // ---------------------------
  // DYNAMIC CHART BUILDER
  // ---------------------------
  const buildDynamicChart = (obj) => {
    if (!obj) return null;

    return {
      labels: Object.keys(obj),
      datasets: [
        {
          data: Object.values(obj),
          backgroundColor: Object.keys(obj).map(() => randomColor()),
          borderWidth: 1,
          hoverOffset: 10,
        }
      ]
    };
  };

  // ---------------------------
  // CHART OPTIONS (ANIMATION + % LABELS)
  // ---------------------------
  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          font: {
            size: 14,
          }
        }
      },

      // Percentage labels inside slices
      datalabels: {
        color: "#fff",
        font: {
          weight: "bold",
          size: 14,
        },
        formatter: (value, ctx) => {
          const total = ctx.chart._metasets[0].total;
          const percentage = ((value / total) * 100).toFixed(1);
          return `${percentage}%`;
        }
      }
    },

    // Smooth fade-in animation
    animation: {
      animateRotate: true,
      animateScale: true,
      duration: 1200,
      easing: "easeInOutQuart",
    },
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Cybercrime Analysis Chatbot</h1>

      {/* MODE SWITCH */}
      <div className="mb-4 flex gap-4">
        <button
          className={`px-4 py-2 rounded ${
            mode === "percent" ? "bg-blue-600 text-white" : "bg-gray-200"
          }`}
          onClick={() => setMode("percent")}
        >
          Percentage Mode
        </button>

        <button
          className={`px-4 py-2 rounded ${
            mode === "numbers" ? "bg-blue-600 text-white" : "bg-gray-200"
          }`}
          onClick={() => setMode("numbers")}
        >
          Numbers Mode
        </button>
      </div>

      {/* INPUT */}
      <form onSubmit={sendQuery} className="mb-6">
        <input
          type="text"
          placeholder="Example: Ransomware 2023"
          className="w-full p-3 border rounded shadow"
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
        />
        <button className="mt-3 px-5 py-2 bg-blue-600 text-white rounded">
          Analyze
        </button>
      </form>

      {loading && <p className="text-lg">Analyzing...</p>}

      {/* RESULTS */}
      {response && (
        <div className="mt-6 bg-white p-6 rounded shadow">

          {/* SUMMARY */}
          <h2 className="text-2xl font-semibold mb-3">
            {response.crime} — {response.year}
          </h2>

          <p className="text-gray-700 leading-relaxed mb-6">
            {response.summary}
          </p>

          {/* CHARTS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* Affected */}
            <div className="bg-gray-50 p-4 rounded shadow">
              <h3 className="text-lg font-semibold mb-2">Affected Breakdown</h3>
              <Pie
                data={buildDynamicChart(response.affected_devices)}
                options={chartOptions}
              />
            </div>

            {/* Loss */}
            <div className="bg-gray-50 p-4 rounded shadow">
              <h3 className="text-lg font-semibold mb-2">Financial Loss Breakdown</h3>
              <Pie
                data={buildDynamicChart(response.financial_loss)}
                options={chartOptions}
              />
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
