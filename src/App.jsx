import React, { useEffect, useState } from 'react';
import RoomForm from './components/RoomForm';
import MaterialPicker from './components/MaterialPicker';
import ResultsPanel from './components/ResultsPanel';
import RTChart from './components/RTChart';
import './index.css';
import {
  calcVolume,
  calcSurfaceAreas,
  calcTotalAbsorption,
  calcRT60,
} from './utils/acoustics';
import materialsData from './lib/materials.json';
import 'katex/dist/katex.min.css';
import { InlineMath } from 'react-katex';
import RT60FrequencyChart from './components/RT60FrequencyChart';
import { calcRT60ByFrequency } from './utils/acoustics';
import roomPresets  from './lib/presets';

function App() {
  const [dimensions, setDimensions] = useState({ length: 5, width: 4, height: 2.8 });
  const volume = calcVolume(dimensions.length, dimensions.width, dimensions.height);
  const surfaceAreas = calcSurfaceAreas(dimensions.length, dimensions.width, dimensions.height);

  const [materials] = useState(materialsData);
  const [selections, setSelections] = useState({
    floor: 'carpet',
    ceiling: 'acousticTile',
    longWalls: 'plaster',
    shortWalls: 'plaster',
  });
  
  const [totalAbsorption, setTotalAbsorption] = useState(0);
  const [rt60, setRt60] = useState(0);
  const [addedTreatment, setAddedTreatment] = useState(0);
  const TREATMENT_ALPHA = 0.9;

  const [absorptionBySurface, setAbsorptionBySurface] = useState({});
  const [frequency, setFrequency] = useState('500hz');

  const [targetRT60, setTargetRT60] = useState(0.5);
  const [requiredAbsorption, setRequiredAbsorption] = useState(0);
  const [addedSabins, setAddedSabins] = useState(0);
  const [treatmentArea, setTreatmentArea] = useState(0);
  const [useEyring, setUseEyring] = useState(false);
  const [rt60ByFreq, setRt60ByFreq] = useState({});


  useEffect(() => {
    if (targetRT60 <= 0) return;
    const required = (0.161 * volume) / targetRT60;
    const added = Math.max(0, required - totalAbsorption);
    const treatment = added / TREATMENT_ALPHA;

    setRequiredAbsorption(required);
    setAddedSabins(added);
    setTreatmentArea(treatment);
  }, [targetRT60, totalAbsorption, volume]);

  useEffect(() => {
    const { total, bySurface } = calcTotalAbsorption(
      surfaceAreas,
      selections,
      materials,
      frequency
    );
    setTotalAbsorption(total);
    setAbsorptionBySurface(bySurface);
  }, [surfaceAreas, selections, materials, frequency]);

  useEffect(() => {
    const addedSabins = addedTreatment * TREATMENT_ALPHA;
    const finalAbsorption = totalAbsorption + addedSabins;
    const method = useEyring ? 'eyring' : 'sabine'
    const rt = calcRT60(volume, finalAbsorption, surfaceAreas.total, method);
    setRt60(rt);
}, [volume, totalAbsorption, addedTreatment, useEyring, surfaceAreas.total]);

  useEffect(() => {
    const results = calcRT60ByFrequency(volume, surfaceAreas, selections, materials, useEyring ? "eyring" : "sabine");
    setRt60ByFreq(results)
  }, [volume, surfaceAreas, selections, materials, useEyring]);

  return (
    <div className="app-container">
      <header className="header">
        <h1>Room Acoustics Calculator</h1>
      </header>

      <section className="introduction">
        <h2>What are Room Acoustics?</h2>
        <p>
          Room acoustics describe how sound reflects, decays, and disperses within a space — factors that directly
          impact speech clarity, comfort, and code compliance. Our acoustic calculator uses Sabine's Formula to
          estimate the RT60 (reverberation time) of your room based on its dimensions and surface finishes.
        </p>
      </section>

      <section className="how-to-calc">
        <h2>How We Calculate RT60</h2>
        <ol>
          <li>Calculate the total amount of Sabins (surface area × NRC for walls, floors, and ceilings).</li>
          <li>
            Apply the formula:{' '}
            <InlineMath math="RT60 = 0.05 \times \frac{\text{Volume}}{\text{Total Absorption}}" />
          </li>
        </ol>
      </section>

      <div className="main-layout">
        <aside className="input-column">
          <div className='preset-selector'>
            <label htmlFor="presetSelect">Room Type Preset</label>
            <select
              id="presetSelect"
              onChange={(e) => {
                const preset = roomPresets[e.target.value];
                if (preset) {
                  setDimensions(preset.dimensions);
                  setSelections(preset.selections);
                  setTargetRT60(preset.targetRT60);
                }
              }}
            >
              <option value="">Custom</option>
              {Object.entries(roomPresets).map(([key,preset]) => (
                <option key={key} value={key}>
                  {preset.name}
                </option>
              ))}
            </select>
          </div>
          <RoomForm dimensions={dimensions} setDimensions={setDimensions} />
          <MaterialPicker
            materials={materials}
            selections={selections}
            setSelections={setSelections}
            addedTreatment={addedTreatment}
            setAddedTreatment={setAddedTreatment}
            TREATMENT_ALPHA={TREATMENT_ALPHA}
          />

          <div className="target-rt60">
            <label htmlFor="targetRT60">Target RT60 (seconds):</label>
            <input
              type="number"
              id="targetRT60"
              min="0.1"
              step="0.1"
              value={targetRT60}
              onChange={(e) => setTargetRT60(parseFloat(e.target.value))}
            />
          </div>

          <div className="treatment-suggestion">
            <h3>Suggested Acoustic Treatment</h3>
            {addedSabins > 0 ? (
              <p>
                To reach a target RT60 of <strong>{targetRT60.toFixed(2)} s</strong>, add approximately{' '}
                <strong>{addedSabins.toFixed(2)} Sabins</strong> — equivalent to{' '}
                <strong>{treatmentArea.toFixed(2)} m²</strong> of acoustic panels (α = {TREATMENT_ALPHA}).
              </p>
            ) : (
              <p>Your room already meets or exceeds the target RT60.</p>
            )}
          </div>

          <div className="formula-toggle">
            <label htmlFor="useEyring">
              <input
                id="useEyring"
                type="checkbox"
                checked={useEyring}
                onChange={(e) => setUseEyring(e.target.checked)}
              />{' '}
              Use Eyring formula (better for highly-absorptive/"dead" rooms)
            </label>
            <p className="formula-note">
              {useEyring ? (
                <em>Eyring selected: Uses average absorption coefficient and total surface area.</em>
              ) : (
                <em>Sabine selected: Simple and widely used approximation.</em>
              )}
            </p>
          </div>
        </aside>

        <section className="output-column">
          <div className="frequency-selector">
            <label htmlFor="frequency">Select Frequency:</label>
            <select
              id="frequency"
              value={frequency}
              onChange={(e) => setFrequency(e.target.value)}
            >
              <option value="125hz">125 Hz</option>
              <option value="250hz">250 Hz</option>
              <option value="500hz">500 Hz</option>
              <option value="1000hz">1000 Hz</option>
              <option value="2000hz">2000 Hz</option>
              <option value="4000hz">4000 Hz</option>
            </select>
          </div>
          <div className="results-meta">
            <p>
              <strong>Formula:</strong> {useEyring ? 'Eyring' : 'Sabine'}
            </p>
            <p>
              <strong>Average absorption (ᾱ):</strong>{' '}
              {surfaceAreas.total > 0 ? (totalAbsorption / surfaceAreas.total).toFixed(3) : '—'}
            </p>
        </div>
          <ResultsPanel
            volume={volume}
            surfaceAreas={surfaceAreas}
            totalAbsorption={totalAbsorption}
            rt60={rt60}
          />
          <RTChart absorptionBySurface={absorptionBySurface} frequency={frequency} />
          <RT60FrequencyChart rt60ByFreq={rt60ByFreq}/>
        </section>
      </div>
    </div>
  );
}

export default App;
