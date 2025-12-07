import React from 'react';
import { BlockMath, InlineMath } from 'react-katex';

export default function MaterialPicker({ materials, selections, setSelections, addedTreatment, setAddedTreatment, TREATMENT_ALPHA}) {
    const handleChange = (e) => {
        const { name, value } = e.target;
        setSelections((prev) => ({...prev, [name]:value,}))
    }

    const renderSelect = (surfaceName) => (
        <label>
            {surfaceName.charAt(0).toUpperCase()+surfaceName.slice(1)}:
            <select
            name={surfaceName}
            value={selections[surfaceName]}
            onChange={handleChange}>
                {Object.keys(materials)
                  .filter((key) => {
                    const allowed = materials[key].surfaces || ["floor", "ceiling", "wall"];
                    if (surfaceName === "floor") return allowed.includes("floor");
                    if (surfaceName === "ceiling") return allowed.includes("ceiling");
                    return allowed.includes("wall"); // longWalls + shortWalls
                })
                .sort((a,b) => materials[a].name.localeCompare(materials[b].name))
                .map((key) => (
                    <option key={key} value={key}>
                      {materials[key].name}
                    </option>
                ))}
            </select>
        </label>
    );

    return (
    <div className="form-section">
        <h3>2. Surface Materials</h3>
        {renderSelect('floor')}
        {renderSelect('ceiling')}
        {renderSelect('longWalls')}
        {renderSelect('shortWalls')}
        <h3>3. "What If" Analysis</h3>
        <div className="treatment-control">
            <label htmlFor="addedTreatment">Add Acoustic Panels (<InlineMath math="\text{m}^2" />): {addedTreatment}<InlineMath math="\text{m}^2" />:</label>
            <input
                type="range"
                id="addedTreatmentSlider"
                min="0"
                max="50"
                step="0.1"
                value={addedTreatment}
                onChange={(e) => setAddedTreatment(parseFloat(e.target.value))}
            />
            <input
                type="number"
                min="0"
                max="50"
                step="0.1"
                value={addedTreatment}
                onChange={(e) => setAddedTreatment(parseFloat(e.target.value))}
            />
        </div>
        <p>
            (Assuming panels have an alpha of {TREATMENT_ALPHA} at 500Hz)
        </p>
    </div>
    );
}