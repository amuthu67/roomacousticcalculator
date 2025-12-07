import React from 'react';

export default function RoomForm({ dimensions, setDimensions }) {

    const handleChange = (e) => {
        const { name, value } = e.target;
        if (value === '') {
            setDimensions((prev) => ({ ...prev, [name]: ''}))
        } else {
            const num = parseFloat(value);
            if (!isNaN(num) && num > 0){
                setDimensions((prev) => ({ ...prev, [name]: num}))
            }
        }
    }
    return (
            <div className="form-section">
                <h3>1. Room Dimensions (meters)</h3>
                <label>
                    Length:
                    <input 
                    type="number"
                    name="length"
                    value={dimensions.length}
                    onChange={handleChange}
                    min="0"
                    step="0.1"/>
                </label> {/* Length */}
                <label>
                    Width:
                    <input
                    type="number"
                    name="width"
                    value={dimensions.width}
                    onChange={handleChange}
                    min="0"
                    step="0.1"/>
                </label> {/* Width */}
                <label>
                    Height:
                    <input
                    type="number"
                    name="height"
                    value={dimensions.height}
                    onChange={handleChange}
                    min="0"
                    step="0.1"/>
                </label> {/* Height */}
            </div>
        );
    };