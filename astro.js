// Calculs astronomiques : position des étoiles dans le ciel local.
// Coordonnées J2000 (ascension droite en heures, déclinaison en degrés).

const STARS = {
  Sirius: [6.752, -16.716, -1.46], Canopus: [6.399, -52.696, -0.74],
  "Rigil Kent": [14.660, -60.835, -0.27], Arcturus: [14.261, 19.182, -0.05],
  Vega: [18.616, 38.784, 0.03], Capella: [5.278, 45.998, 0.08],
  Rigel: [5.242, -8.202, 0.13], Procyon: [7.655, 5.225, 0.34],
  Achernar: [1.629, -57.237, 0.46], Betelgeuse: [5.919, 7.407, 0.5],
  Hadar: [14.064, -60.373, 0.61], Altair: [19.846, 8.868, 0.77],
  Acrux: [12.443, -63.099, 0.77], Aldebaran: [4.599, 16.509, 0.85],
  Spica: [13.420, -11.161, 0.97], Antares: [16.490, -26.432, 1.09],
  Pollux: [7.755, 28.026, 1.14], Fomalhaut: [22.961, -29.622, 1.16],
  Deneb: [20.690, 45.280, 1.25], Mimosa: [12.795, -59.689, 1.25],
  Regulus: [10.140, 11.967, 1.35], Castor: [7.577, 31.888, 1.58],
  Shaula: [17.560, -37.104, 1.62], Gacrux: [12.519, -57.113, 1.63],
  Bellatrix: [5.419, 6.350, 1.64], Elnath: [5.438, 28.608, 1.65],
  Alnilam: [5.604, -1.202, 1.69], Alnitak: [5.679, -1.943, 1.77],
  Alioth: [12.900, 55.960, 1.77], Dubhe: [11.062, 61.751, 1.79],
  Mirfak: [3.405, 49.861, 1.79], Alkaid: [13.792, 49.313, 1.86],
  Alphard: [9.460, -8.659, 1.98], Polaris: [2.530, 89.264, 1.98],
  Hamal: [2.120, 23.463, 2.0], Saiph: [5.796, -9.670, 2.06],
  Alpheratz: [0.140, 29.091, 2.06], Mirach: [1.162, 35.621, 2.05],
  Nunki: [18.921, -26.297, 2.05], Rasalhague: [17.582, 12.560, 2.07],
  Kochab: [14.845, 74.155, 2.08], Algieba: [10.333, 19.842, 2.08],
  Almach: [2.065, 42.330, 2.1], Algol: [3.136, 40.956, 2.1],
  Denebola: [11.818, 14.572, 2.14], Sadr: [20.370, 40.257, 2.23],
  Mintaka: [5.533, -0.299, 2.23], Schedar: [0.675, 56.537, 2.24],
  Caph: [0.153, 59.150, 2.27], Mizar: [13.399, 54.925, 2.27],
  Merak: [11.031, 56.382, 2.37], Scheat: [23.063, 28.083, 2.42],
  Phecda: [11.897, 53.695, 2.44], "Gamma Cas": [0.945, 60.717, 2.47],
  Gienah: [20.770, 33.970, 2.48], Markab: [23.079, 15.205, 2.49],
  Ruchbah: [1.430, 60.235, 2.68], Algenib: [0.221, 15.184, 2.83],
  "Delta Cyg": [19.750, 45.131, 2.87], Albireo: [19.512, 27.960, 3.05],
  Megrez: [12.257, 57.033, 3.31], Segin: [1.907, 63.670, 3.37],
};

const LINES = [
  // Orion
  ["Betelgeuse", "Bellatrix"], ["Bellatrix", "Mintaka"], ["Mintaka", "Alnilam"],
  ["Alnilam", "Alnitak"], ["Alnitak", "Saiph"], ["Saiph", "Rigel"],
  ["Rigel", "Mintaka"], ["Betelgeuse", "Alnitak"],
  // Grande Ourse
  ["Dubhe", "Merak"], ["Merak", "Phecda"], ["Phecda", "Megrez"], ["Megrez", "Dubhe"],
  ["Megrez", "Alioth"], ["Alioth", "Mizar"], ["Mizar", "Alkaid"],
  // Cassiopée
  ["Caph", "Schedar"], ["Schedar", "Gamma Cas"], ["Gamma Cas", "Ruchbah"], ["Ruchbah", "Segin"],
  // Cygne
  ["Deneb", "Sadr"], ["Sadr", "Albireo"], ["Gienah", "Sadr"], ["Sadr", "Delta Cyg"],
  // Pégase et Andromède
  ["Markab", "Scheat"], ["Scheat", "Alpheratz"], ["Alpheratz", "Algenib"], ["Algenib", "Markab"],
  ["Alpheratz", "Mirach"], ["Mirach", "Almach"],
  // Gémeaux, Lion, Croix du Sud
  ["Castor", "Pollux"], ["Regulus", "Algieba"], ["Regulus", "Denebola"], ["Algieba", "Denebola"],
  ["Acrux", "Gacrux"], ["Mimosa", "Hadar"],
  // Triangle d'été
  ["Vega", "Deneb"], ["Deneb", "Altair"], ["Altair", "Vega"],
];

const rad = (d) => (d * Math.PI) / 180;
const deg = (r) => (r * 180) / Math.PI;

function julianDate(date) {
  return date.getTime() / 86400000 + 2440587.5;
}

// Temps sidéral local en degrés
function localSiderealTime(date, lon) {
  const d = julianDate(date) - 2451545.0;
  const gmst = 280.46061837 + 360.98564736629 * d;
  return (((gmst + lon) % 360) + 360) % 360;
}

// Renvoie { alt, az } en degrés (az : 0 = nord, 90 = est)
function toHorizontal(raHours, dec, lat, lst) {
  const ha = rad(lst - raHours * 15);
  const phi = rad(lat);
  const delta = rad(dec);
  const sinAlt = Math.sin(delta) * Math.sin(phi) + Math.cos(delta) * Math.cos(phi) * Math.cos(ha);
  const alt = Math.asin(sinAlt);
  const y = -Math.sin(ha) * Math.cos(delta);
  const x = Math.sin(delta) * Math.cos(phi) - Math.cos(delta) * Math.sin(phi) * Math.cos(ha);
  const az = (deg(Math.atan2(y, x)) + 360) % 360;
  return { alt: deg(alt), az };
}

function skyPositions(date, lat, lon) {
  const lst = localSiderealTime(date, lon);
  const out = {};
  for (const [name, [ra, dec, mag]] of Object.entries(STARS)) {
    out[name] = { ...toHorizontal(ra, dec, lat, lst), mag };
  }
  return out;
}

if (typeof module !== "undefined") {
  module.exports = { STARS, LINES, skyPositions, localSiderealTime, toHorizontal };
}
