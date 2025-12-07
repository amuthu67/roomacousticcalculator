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
    } from 'chart.js'

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
);

export default function RTChart({ absorptionBySurface = {}, frequency }) {
    const data = {
        labels: ['Floor','Ceiling','Long Walls', 'Short Walls'],
        datasets:[
            {
                label: 'Absorption (Sabins)',
                data: [
                    absorptionBySurface.floor || 0,
                    absorptionBySurface.ceiling || 0,
                    absorptionBySurface.longWalls || 0,
                    absorptionBySurface.shortWalls || 0,
                ],
                backgroundColor: 'rgba(75, 192, 192, 0.6)'
            },
        ],
    };

    const options = {
        responsive: true,
        plugins: {
            legend: { position:'top' },
            title: { display: true, text:'Absorption by Surface (${frequency})' },
        }
    };

    return (
    <div className="chart-container">
        <h3>Absorption Sources</h3>
        <Bar options={options} data={data}/>
    </div>
    );
}