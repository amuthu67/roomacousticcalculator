import React from 'react';
import { BlockMath, InlineMath } from 'react-katex';

export default function ResultsPanel({ volume, surfaceAreas, totalAbsorption, rt60 }) {
    const getIntepretation = (rt) => {
        if (rt <= 0) return "N/A";
        if (rt < 0.4) return "Very 'dead'. Good for recording studios or vocal booths.";
        if (rt < 0.7) return "Good for speech clarity. Ideal for classrooms or conference rooms.";
        if (rt < 1.1) return "Lively. Good for small music performances.";
        if (rt < 2.0) return "Reverberant. Suitable for larger music halls.";
        if (rt >= 2.0) return "Very 'live'. Only suitable for large spaces like cathhedrals.";
    };
    <p><strong>Interpretation:</strong>{getIntepretation(rt60)}</p>
    return (
    <div className="materialPicker">
        <h3>4. Results</h3>
        <p>Volume: <strong>{volume.toFixed(2)} <InlineMath math="\text{m}^3" /></strong></p>
        <h4>Surface Areas:</h4>
        <ul>
            <li>Floor: {surfaceAreas.floor.toFixed(2)} <InlineMath math="\text{m}^2" /></li>
            <li>Ceiling: {surfaceAreas.ceiling.toFixed(2)} <InlineMath math="\text{m}^2" /></li>
            <li>Long Walls: {surfaceAreas.longWalls.toFixed(2)} <InlineMath math="\text{m}^2" /></li>
            <li>Short Walls: {surfaceAreas.shortWalls.toFixed(2)} <InlineMath math="\text{m}^2" /></li>
            <li><strong>Total: {surfaceAreas.total.toFixed(2)} <InlineMath math="\text{m}^2" /></strong></li>
        </ul>
        <p>Total Absorption: <strong>{totalAbsorption.toFixed(2)} Sabins</strong></p>
        <h3>Calculated RT60:</h3>
        <h2 className='rt60-result'>{rt60.toFixed(4)} seconds</h2>
    </div>
    );
}