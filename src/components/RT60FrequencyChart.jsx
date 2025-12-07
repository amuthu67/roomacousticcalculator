import React from "react"
import { Line } from "react-chartjs-2"
import {
    Chart as ChartJS, 
    CategoryScale, 
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
} from "chart.js"

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

export default function RT60FrequencyChart({ rt60ByFreq = {} }){
    const labels = Object.keys(rt60ByFreq);
    const data = {
        labels, 
        datasets: [
            {
                label: "RT60 (seconds)",
                data: labels.map((f) => rt60ByFreq[f] || 0),
                borderColor: "rgba(75, 192, 192, 1)",
                backgroundColor: "rgba(75, 192, 192, 0.3)",
                tension: 0.3,
            }
        ]
    }

    const options = {
        responsive: true, 
        plugin: {
            legend: { position: "top" },
            title: { display: true, text: "RT60 Across Frequency Bands" },
        },
        scales: {
            y: { beginAtZero: true, title: { display: true, text: "Seconds" } },
            x: { title: { display: true, text: "Frequency Band (Hz)" } }
        },
    };

    return (
        <div className="chart-container">
            <h3>RT60 by Frequency</h3>
            <Line data={data} options={options}/>
        </div>
    )
}