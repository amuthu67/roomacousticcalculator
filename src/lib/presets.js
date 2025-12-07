const roomPresets = {
  custom: {
    name: "Custom Room",
    dimensions: { length: 6, width: 5, height: 3 },
    selections: {
      floor: "woodParquet",              
      ceiling: "plasterboardCeiling",    
      longWalls: "plasterMasonry",  
      shortWalls: "plasterMasonry",
    },
    targetRT60: 0.7, 
  },

  classroom: {
    name: "Classroom",
    dimensions: { length: 8, width: 6, height: 3 },
    selections: {
      floor: "vinylTile",
      ceiling: "plasterboardCeiling",
      longWalls: "plasterMasonry",
      shortWalls: "plasterMasonry",
    },
    targetRT60: 0.6,
  },

  studio: {
    name: "Recording Studio",
    dimensions: { length: 5, width: 4, height: 2.8 },
    selections: {
      floor: "carpet",
      ceiling: "fiberglass50mm",
      longWalls: "fiberglass50mm",
      shortWalls: "fiberglass50mm",
    },
    targetRT60: 0.3,
  },

  concertHall: {
    name: "Concert Hall",
    dimensions: { length: 20, width: 15, height: 10 },
    selections: {
      floor: "woodParquet",
      ceiling: "plasterMasonry",
      longWalls: "plasterMasonry",
      shortWalls: "plasterMasonry",
    },
    targetRT60: 1.8,
  },

  office: {
    name: "Office Space",
    dimensions: { length: 10, width: 8, height: 3 },
    selections: {
      floor: "carpet",
      ceiling: "plasterboardCeiling",
      longWalls: "plasterboardWall",
      shortWalls: "plasterboardWall",
    },
    targetRT60: 0.5,
  },

  lectureHall: {
    name: "Lecture Hall",
    dimensions: { length: 15, width: 12, height: 6 },
    selections: {
      floor: "woodParquet",
      ceiling: "fiberglass25mm",
      longWalls: "plasterMasonry",
      shortWalls: "fiberglass25mm",
    },
    targetRT60: 0.8,
  },
};

export default roomPresets;
