export function calcVolume(length, width, height) {
    return length * width * height;
}

export function calcSurfaceAreas(length, width, height) {
    const floor = length * width;
    const ceiling = floor;
    const longWalls = 2 * (length * height);
    const shortWalls = 2 * (width * height);
    const total = floor + ceiling + longWalls + shortWalls;
    return{
        floor,
        ceiling,
        longWalls,
        shortWalls,
        total,
    }
}
const FREQ_BAND = '500hz'
export function calcTotalAbsorption(surfaceAreas, selections, materials, FREQ_BAND='500hz'){
    try{
        const bySurface = {
            floor: surfaceAreas.floor * materials[selections.floor].coefficients[FREQ_BAND],
            ceiling: surfaceAreas.ceiling * materials[selections.ceiling].coefficients[FREQ_BAND],
            longWalls: surfaceAreas.longWalls * materials[selections.longWalls].coefficients[FREQ_BAND],
            shortWalls: surfaceAreas.shortWalls * materials[selections.shortWalls].coefficients[FREQ_BAND]
        };
        
        const total = bySurface.floor + bySurface.ceiling + bySurface.longWalls + bySurface.shortWalls;

        return { total, bySurface };
    } catch(error){
        console.error("Error calculating absorption:", error);
        return {total: 0, bySurface:{}};
    }
}
 
export function calcRT60(volume, totalAbsorption, totalSurfaceArea = null, method = 'sabine') {
  
  if (!volume || volume <= 0) return 0;
  if (method === 'sabine') {
    if (totalAbsorption <= 0) return 0;
    return (0.161 * volume) / totalAbsorption;
  }

  
  if (method === 'eyring') {
    
    if (!totalSurfaceArea || totalSurfaceArea <= 0) {
      if (totalAbsorption <= 0) return 0;
      return (0.161 * volume) / totalAbsorption;
    }

    const alphaAvg = totalAbsorption / totalSurfaceArea;
    if (alphaAvg <= 0) {
      return 0; 
    }
    const eps = 1e-6;
    if (alphaAvg >= 1 - eps) {
      return 0;
    }

    const denom = -totalSurfaceArea * Math.log(1 - alphaAvg);

    if (denom <= 0) return 0; 
    return (0.161 * volume) / denom;
  }

  if (totalAbsorption <= 0) return 0;
  return (0.161 * volume) / totalAbsorption;
}

export function calcRT60ByFrequency(volume, surfaceAreas, selections, materials, method = "sabine"){
  const bands = ["125hz", "250hz", "500hz", "1000hz", "2000hz", "4000hz"];
  const results ={};

  bands.forEach((freq) => {
    const { total } = calcTotalAbsorption(surfaceAreas, selections, materials, freq);
    const rt = calcRT60(volume, total, surfaceAreas.total, method);
    results[freq] = rt;
  });

  return results;
}