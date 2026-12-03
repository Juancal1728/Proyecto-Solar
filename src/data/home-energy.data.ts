export const homeAssumptions = {
  billingDays: 30,
  importPrice: 850,
  exportValue: 330,
  solarCapacity: 2.1,
  batteryCapacity: 3,
  batteryEfficiency: 0.88,
} as const;

export const homeScenarios = [
  { id: "grid", label: "Solo red", equipmentCost: 0, solar: false, battery: false },
  { id: "solar", label: "Paneles + red", equipmentCost: 11_000_000, solar: true, battery: false },
  { id: "battery", label: "Paneles + batería + red", equipmentCost: 18_500_000, solar: true, battery: true },
] as const;

export type HomeScenario = (typeof homeScenarios)[number];
export type CoolingSchedule = "afternoon" | "evening";

export const homeDevices = [
  { id: "panels", label: "Paneles", detail: "Lugar ilustrativo en el faldón despejado del techo. La visita técnica valida sombras, orientación y estructura.", x: 66, y: 19 },
  { id: "cooling", label: "Aire acondicionado", detail: "Mover la climatización hacia las horas de sol puede aumentar el autoconsumo del mismo sistema.", x: 20, y: 42 },
  { id: "fridge", label: "Nevera", detail: "Su demanda se reparte durante el día y la noche. El modelo usa una potencia promedio para representar sus ciclos.", x: 28, y: 23 },
  { id: "router", label: "Internet", detail: "El router se mantiene encendido todo el día. Su consumo es bajo, pero continuo.", x: 61, y: 52 },
  { id: "lighting", label: "Iluminación", detail: "Las luces se usan principalmente al anochecer, cuando la producción fotovoltaica cae a cero en el modelo.", x: 71, y: 34 },
] as const;

export type HomeDeviceId = (typeof homeDevices)[number]["id"];

const solarByHour = [0, 0, 0, 0, 0, 0, 0, .12, .32, .62, .94, 1.22, 1.36, 1.32, 1.12, .8, .42, .16, 0, 0, 0, 0, 0, 0];
const hourOfDay = Array.from({ length: 24 }, (_, hour) => hour);

export function deviceEnergy(device: HomeDeviceId, hour: number, schedule: CoolingSchedule) {
  const coolingStart = schedule === "afternoon" ? 11 : 18;
  switch (device) {
    case "panels": return solarByHour[hour];
    case "cooling": return hour >= coolingStart && hour < coolingStart + 5 ? .78 : 0;
    case "fridge": return .04;
    case "router": return .012;
    case "lighting": return hour >= 18 && hour < 23 ? .1 : 0;
  }
}

function demandAt(hour: number, schedule: CoolingSchedule) {
  const otherDevices = hour >= 6 && hour < 18 ? .17 : hour >= 18 && hour < 23 ? .30 : .07;
  return otherDevices + deviceEnergy("cooling", hour, schedule) + deviceEnergy("fridge", hour, schedule)
    + deviceEnergy("router", hour, schedule) + deviceEnergy("lighting", hour, schedule);
}

export function simulateHome(scenario: HomeScenario, schedule: CoolingSchedule) {
  const { billingDays, importPrice, exportValue, batteryCapacity, batteryEfficiency } = homeAssumptions;
  let charge = 0;

  function simulateHour(hour: number) {
    const demand = demandAt(hour, schedule);
    const generated = scenario.solar ? solarByHour[hour] : 0;
    const direct = Math.min(demand, generated);
    const surplus = generated - direct;
    const deficit = demand - direct;
    const charged = scenario.battery ? Math.max(0, Math.min(surplus, batteryCapacity - charge)) : 0;
    const fromBattery = scenario.battery ? Math.min(deficit, charge * batteryEfficiency) : 0;
    charge += charged - fromBattery / batteryEfficiency;

    return { hour, demand, generated, direct, fromBattery, bought: deficit - fromBattery, exported: surplus - charged };
  }

  // Warm up one cycle so overnight discharge can use charge from the previous day.
  hourOfDay.forEach(simulateHour);
  const hours = hourOfDay.map(simulateHour);
  const monthly = hours.reduce((totals, line) => ({
    demand: totals.demand + line.demand * billingDays,
    bought: totals.bought + line.bought * billingDays,
    exported: totals.exported + line.exported * billingDays,
  }), { demand: 0, bought: 0, exported: 0 });

  const withoutSolar = monthly.demand * importPrice;
  const billedImports = monthly.bought * importPrice;
  const exportCredit = monthly.exported * exportValue;
  const netBill = billedImports - exportCredit;
  const monthlySavings = withoutSolar - netBill;

  return {
    hours, monthly, withoutSolar, billedImports, exportCredit, netBill, monthlySavings,
    solarCoverage: (monthly.demand - monthly.bought) / monthly.demand,
    paybackYears: scenario.equipmentCost > 0 && monthlySavings > 0 ? scenario.equipmentCost / (12 * monthlySavings) : null,
  };
}
