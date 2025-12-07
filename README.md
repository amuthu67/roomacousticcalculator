# Room Acoustics Calculator

A web-based **Room Acoustics Calculator** that estimates the **reverberation time (RT60)** of a space using **Sabine** and **Eyring** formulas.  
You can input room dimensions, select materials for each surface, and visualize how sound absorption varies across frequency bands.

Built with **React**.

---

## Features

- **Sabine & Eyring RT60 Calculations**
  - Switch between the two classical models for different room types.
- **Interactive Controls**
  - Change dimensions, materials, and frequency bands.
- **Frequency-Dependent Analysis**
  - View RT60 across standard octave bands (125 Hz – 4000 Hz).
- **Material Library**
  - Includes a JSON-based database of real-world materials with absorption coefficients.
- **Room Presets**
  - Quickly simulate common room types (classroom, studio, lecture hall, etc.).
- **Dynamic Charts**
  - Visualize absorption per surface and RT60 vs frequency.
- **Treatment Suggestions**
  - Estimate additional acoustic treatment (in m²) needed to reach a target RT60.

---

## Tech Stack

- **React (Vite or CRA)** – frontend framework  
- **Recharts** – for chart visualizations  
- **KaTeX** – for rendering acoustic formulas  
- **JSON-based data** – materials and room presets  

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/yourusername/room-acoustics-calculator.git
cd room-acoustics-calculator
