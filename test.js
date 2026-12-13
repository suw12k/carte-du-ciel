const assert = require("assert");
const { skyPositions } = require("./astro.js");

// L'altitude de l'étoile Polaire est à peu près égale à la latitude
for (const lat of [48.857, 33.573, 60]) {
  const p = skyPositions(new Date("2026-12-13T21:00:00Z"), lat, 2.35).Polaris;
  assert(Math.abs(p.alt - lat) < 1.2, `Polaris à ${p.alt.toFixed(2)}° pour lat ${lat}`);
}

// Depuis l'hémisphère sud, la Polaire est sous l'horizon
assert(skyPositions(new Date(), -33.87, 151.2).Polaris.alt < 0);

// Paris, mi-décembre vers minuit : Orion est levé au sud-est / sud
const orion = skyPositions(new Date("2026-12-14T23:00:00Z"), 48.857, 2.352).Betelgeuse;
assert(orion.alt > 30 && orion.az > 120 && orion.az < 220, JSON.stringify(orion));

console.log("Tous les tests passent ✓");
