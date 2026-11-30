// Accurate zones for major cities in Algeria
export const algerianZones = [
  {
    id: 1,
    label: "Zone Alger Centre",
    color: "#34D399", // green-400
    manager: "Ahmed Boumlik",
    points: [
      { latitude: 36.7762, longitude: 3.0541 }, // Alger Centre
      { latitude: 36.7689, longitude: 3.0688 }, // Casbah
      { latitude: 36.7528, longitude: 3.0665 }, // Bab El Oued
      { latitude: 36.7478, longitude: 3.0535 }, // Bologhine
      { latitude: 36.7533, longitude: 3.0334 }, // Rais Hamidou
      { latitude: 36.7652, longitude: 3.0363 }, // Bains Romains
      { latitude: 36.7762, longitude: 3.0541 }, // Back to start to close polygon
    ],
  },
  {
    id: 2,
    label: "Zone Alger Est",
    color: "#60A5FA", // blue-400
    manager: "Karim Benzarti",
    points: [
      { latitude: 36.7222, longitude: 3.1816 }, // Bab Ezzouar center
      { latitude: 36.7355, longitude: 3.2002 }, // Bordj El Kiffan
      { latitude: 36.7491, longitude: 3.1789 }, // El Mohammadia
      { latitude: 36.7317, longitude: 3.1559 }, // Dar El Beida
      { latitude: 36.7138, longitude: 3.162 }, // Oued Smar
      { latitude: 36.7222, longitude: 3.1816 }, // Back to start
    ],
  },
  {
    id: 3,
    label: "Zone Oran Centre",
    color: "#F87171", // red-400
    manager: "Leila Bouaziz",
    points: [
      { latitude: 35.6969, longitude: -0.6331 }, // Oran center
      { latitude: 35.7033, longitude: -0.65 }, // Front de mer
      { latitude: 35.712, longitude: -0.642 }, // Mers El Kébir
      { latitude: 35.7058, longitude: -0.611 }, // Es Senia
      { latitude: 35.69, longitude: -0.61 }, // Bir El Djir
      { latitude: 35.683, longitude: -0.63 }, // Sidi El Houari
      { latitude: 35.6969, longitude: -0.6331 }, // Back to start
    ],
  },
  {
    id: 4,
    label: "Zone export constantine",
    color: "#FBBF24", // yellow-400
    manager: "Sofiane Feghouli",
    points: [
      { latitude: 36.365, longitude: 6.61 }, // export constantine center
      { latitude: 36.375, longitude: 6.63 }, // Sidi Mabrouk
      { latitude: 36.38, longitude: 6.615 }, // Zouaghi Slimane
      { latitude: 36.373, longitude: 6.59 }, // Ziadia
      { latitude: 36.361, longitude: 6.585 }, // El Kantara
      { latitude: 36.355, longitude: 6.603 }, // Sidi Rached
      { latitude: 36.365, longitude: 6.61 }, // Back to start
    ],
  },
  {
    id: 5,
    label: "Zone Annaba",
    color: "#A78BFA", // purple-400
    manager: "Selma Rahmi",
    points: [
      { latitude: 36.9, longitude: 7.765 }, // Annaba center
      { latitude: 36.91, longitude: 7.775 }, // El Bouni
      { latitude: 36.915, longitude: 7.75 }, // Sidi Amar
      { latitude: 36.905, longitude: 7.73 }, // El Hadjar
      { latitude: 36.89, longitude: 7.74 }, // Seraïdi
      { latitude: 36.885, longitude: 7.755 }, // Sidi Salem
      { latitude: 36.9, longitude: 7.765 }, // Back to start
    ],
  },
  {
    id: 6,
    label: "Zone Blida",
    color: "#34D399", // green-400
    manager: "Hamid Ziari",
    points: [
      { latitude: 36.47, longitude: 2.83 }, // Blida center
      { latitude: 36.485, longitude: 2.845 }, // Boufarik
      { latitude: 36.49, longitude: 2.82 }, // Ouled Yaich
      { latitude: 36.475, longitude: 2.8 }, // Beni Mered
      { latitude: 36.46, longitude: 2.81 }, // Chréa
      { latitude: 36.465, longitude: 2.825 }, // Beni Tamou
      { latitude: 36.47, longitude: 2.83 }, // Back to start
    ],
  },
  {
    id: 7,
    label: "Zone Sétif",
    color: "#F87171", // red-400
    manager: "Fatima Zouaoui",
    points: [
      { latitude: 36.19, longitude: 5.41 }, // Sétif center
      { latitude: 36.2, longitude: 5.425 }, // Ain Arnat
      { latitude: 36.21, longitude: 5.41 }, // El Eulma
      { latitude: 36.2, longitude: 5.39 }, // Ain Abessa
      { latitude: 36.18, longitude: 5.395 }, // Ain El Kebira
      { latitude: 36.185, longitude: 5.405 }, // Ouricia
      { latitude: 36.19, longitude: 5.41 }, // Back to start
    ],
  },
];

// Example sales points within these zones
export const salespointsInZones = [
  // Alger Centre
  {
    id: 1,
    name: "Mobilis Alger Centre",
    latitude: 36.7762,
    longitude: 3.0541,
    city: "Alger",
  },
  {
    id: 2,
    name: "Mobilis Didouche Mourad",
    latitude: 36.7695,
    longitude: 3.0565,
    city: "Alger",
  },
  {
    id: 3,
    name: "Mobilis Bab El Oued",
    latitude: 36.7536,
    longitude: 3.0595,
    city: "Alger",
  },

  // Alger Est
  {
    id: 4,
    name: "Mobilis Bab Ezzouar",
    latitude: 36.7222,
    longitude: 3.1816,
    city: "Alger",
  },
  {
    id: 5,
    name: "Mobilis Bordj El Kiffan",
    latitude: 36.7355,
    longitude: 3.1902,
    city: "Alger",
  },

  // Oran
  {
    id: 6,
    name: "Mobilis Oran Centre",
    latitude: 35.6969,
    longitude: -0.6331,
    city: "Oran",
  },
  {
    id: 7,
    name: "Mobilis Front de Mer",
    latitude: 35.7033,
    longitude: -0.646,
    city: "Oran",
  },

  // export constantine
  {
    id: 8,
    name: "Mobilis export constantine",
    latitude: 36.365,
    longitude: 6.61,
    city: "export constantine",
  },

  // Annaba
  {
    id: 9,
    name: "Mobilis Annaba",
    latitude: 36.9,
    longitude: 7.765,
    city: "Annaba",
  },

  // Blida
  {
    id: 10,
    name: "Mobilis Blida",
    latitude: 36.47,
    longitude: 2.83,
    city: "Blida",
  },
];

// An example route between sales points in Algiers
export const exampleRoute = [
  {
    id: 1,
    name: "Route Alger Centre",
    points: [
      { latitude: 36.7762, longitude: 3.0541 }, // Mobilis Alger Centre
      { latitude: 36.7695, longitude: 3.0565 }, // Mobilis Didouche Mourad
      { latitude: 36.7536, longitude: 3.0595 }, // Mobilis Bab El Oued
      { latitude: 36.7478, longitude: 3.0535 }, // Another PDV in Bologhine
      { latitude: 36.755, longitude: 3.0425 }, // Final PDV in the route
    ],
  },
];

// Example CVI (Commercial Itinerant) locations
export const cviLocations = [
  {
    id: 1,
    name: "Ahmed Boumlik",
    status: "active",
    zone: "Zone Alger Centre",
    lastUpdate: "10:45",
    currentTask: "Visite PDV Mobilis Alger Centre",
    location: { latitude: 36.7762, longitude: 3.0541 },
  },
  {
    id: 2,
    name: "Karim Benzarti",
    status: "active",
    zone: "Zone Alger Est",
    lastUpdate: "10:30",
    currentTask: "Visite PDV Mobilis Bab Ezzouar",
    location: { latitude: 36.7222, longitude: 3.1816 },
  },
  {
    id: 3,
    name: "Leila Bouaziz",
    status: "active",
    zone: "Zone Oran Centre",
    lastUpdate: "09:15",
    currentTask: "Visite PDV Mobilis Front de Mer",
    location: { latitude: 35.7033, longitude: -0.646 },
  },
  {
    id: 4,
    name: "Sofiane Feghouli",
    status: "break",
    zone: "Zone export constantine",
    lastUpdate: "10:20",
    location: { latitude: 36.365, longitude: 6.61 },
  },
  {
    id: 5,
    name: "Selma Rahmi",
    status: "active",
    zone: "Zone Annaba",
    lastUpdate: "10:40",
    currentTask: "Prospection Annaba Centre",
    location: { latitude: 36.9, longitude: 7.765 },
  },
];
