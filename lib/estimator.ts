export type EstimateInput = {
  system: "Furnace" | "AC" | "Heat Pump" | "Mini Split";
  homeSize: "Under 1200 sq ft" | "1200–1800" | "1800–2500" | "2500+";
  age: "Under 5 years" | "5–10 years" | "10–15 years" | "15+ years";
  installationType: "Replacement" | "New Installation";
  efficiency: "Standard" | "High Efficiency" | "Premium Efficiency";
  ductwork: "Existing ductwork is usable" | "Ductwork needs modification" | "No ductwork";
  thermostat: "Keep existing thermostat" | "Standard thermostat" | "Smart thermostat";
  iaq: "None" | "Air purifier" | "Humidifier" | "Dehumidifier" | "Multiple add-ons";
};

const base: Record<EstimateInput["system"], [number, number]> = {
  Furnace: [4500, 7200],
  AC: [4800, 7600],
  "Heat Pump": [6800, 10500],
  "Mini Split": [4200, 7900]
};

function modifier(input: EstimateInput): [number, number] {
  let low = 0, high = 0;

  const size: Record<EstimateInput["homeSize"], [number, number]> = {
    "Under 1200 sq ft": [0, 0],
    "1200–1800": [500, 800],
    "1800–2500": [1200, 1900],
    "2500+": [2200, 3400]
  };
  low += size[input.homeSize][0]; high += size[input.homeSize][1];

  if (input.installationType === "New Installation") { low += 900; high += 1800; }
  if (input.efficiency === "High Efficiency") { low += 900; high += 1500; }
  if (input.efficiency === "Premium Efficiency") { low += 1700; high += 2900; }

  if (input.ductwork === "Ductwork needs modification") { low += 700; high += 1800; }
  if (input.ductwork === "No ductwork") { low += 2200; high += 5200; }

  if (input.thermostat === "Standard thermostat") { low += 150; high += 300; }
  if (input.thermostat === "Smart thermostat") { low += 300; high += 650; }

  const iaq: Record<EstimateInput["iaq"], [number, number]> = {
    "None": [0, 0],
    "Air purifier": [650, 1500],
    "Humidifier": [500, 1100],
    "Dehumidifier": [1400, 2800],
    "Multiple add-ons": [1800, 4200]
  };
  low += iaq[input.iaq][0]; high += iaq[input.iaq][1];

  return [low, high];
}

export function calculateEstimate(input: EstimateInput) {
  const [bLow, bHigh] = base[input.system];
  const [mLow, mHigh] = modifier(input);
  return { low: bLow + mLow, high: bHigh + mHigh };
}
