/**
 * Simulates an AI-based dynamic pricing algorithm.
 * Uses historical data proxies (like season/month and equipment type) 
 * to adjust pricing dynamically based on expected demand.
 */

export const calculateDynamicPricing = (basePrice, equipmentType, currentMonth) => {
  // Fallback to real month if not provided
  if (currentMonth === undefined || currentMonth === null) {
    currentMonth = new Date().getMonth(); // 0-11
  }

  let surgePercentage = 0;
  let isSurging = false;

  const type = equipmentType.toLowerCase();

  // Rule 1: Harvesters and Balers peak during Rabi (April-May) and Kharif (Oct-Nov) harvests.
  if (type.includes('harvester') || type.includes('baler')) {
    if ([3, 4, 9, 10].includes(currentMonth)) {
      surgePercentage = 15; // +15% surge
    }
  }
  
  // Rule 2: Tractors, Ploughs, and Seeders peak during sowing seasons (June-July, Nov-Dec).
  if (type.includes('tractor') || type.includes('plough') || type.includes('seeder') || type.includes('cultivator')) {
    if ([5, 6, 10, 11].includes(currentMonth)) {
      surgePercentage = 10; // +10% surge
    }
  }

  // Calculate new price
  const priceMultiplier = 1 + (surgePercentage / 100);
  const currentPrice = Math.round(basePrice * priceMultiplier);

  if (surgePercentage > 0) {
    isSurging = true;
  }

  return {
    price: currentPrice,
    basePrice,
    isSurging,
    surgePercentage
  };
};
