// Mock data layer — swap with real Google Sheets / METRC API later

export interface Delivery {
  id: string;
  date: string;
  cultivator: string;
  dispensary: string;
  driver: string;
  status: "pending" | "in-transit" | "delivered" | "cancelled";
  items: number;
  weight: string;
  revenue: number;
}

export interface Driver {
  id: string;
  name: string;
  phone: string;
  van: string;
  status: "active" | "off-duty" | "en-route";
  deliveriesToday: number;
  deliveriesTotal: number;
  currentRoute?: string;
}

export interface InventoryItem {
  id: string;
  product: string;
  cultivator: string;
  category: string;
  quantity: number;
  unit: string;
  metrcTag: string;
  metrcCompliant: boolean;
  lastUpdated: string;
}

export interface RevenueData {
  date: string;
  revenue: number;
  deliveries: number;
}

export const deliveries: Delivery[] = [
  { id: "DEL-001", date: "2026-04-07", cultivator: "Big River Cannabis Company", dispensary: "Dabbs Dispensary (Meridian)", driver: "Marcus J.", status: "delivered", items: 12, weight: "2.4 lbs", revenue: 3200 },
  { id: "DEL-002", date: "2026-04-07", cultivator: "Southern Sky Brands", dispensary: "Rootdown (Biloxi)", driver: "DeShawn W.", status: "delivered", items: 8, weight: "1.8 lbs", revenue: 2400 },
  { id: "DEL-003", date: "2026-04-07", cultivator: "Keen Cannabis", dispensary: "Green Magnolia (Tupelo)", driver: "Marcus J.", status: "in-transit", items: 15, weight: "3.1 lbs", revenue: 4100 },
  { id: "DEL-004", date: "2026-04-07", cultivator: "Boom Boom Farms", dispensary: "Cultivated Wellness No. 1 (Tupelo)", driver: "Tyrone B.", status: "pending", items: 6, weight: "1.2 lbs", revenue: 1800 },
  { id: "DEL-005", date: "2026-04-07", cultivator: "Dragon Fire Farms", dispensary: "Coast Cannabis (Bay St. Louis)", driver: "DeShawn W.", status: "pending", items: 10, weight: "2.0 lbs", revenue: 2900 },
  { id: "DEL-006", date: "2026-04-06", cultivator: "Gatlin Creek Farms", dispensary: "Lions Paw (Gulfport)", driver: "Marcus J.", status: "delivered", items: 9, weight: "1.9 lbs", revenue: 2700 },
  { id: "DEL-007", date: "2026-04-06", cultivator: "Southern Crop", dispensary: "High Hopes Dispensary (Meridian)", driver: "Tyrone B.", status: "delivered", items: 14, weight: "2.8 lbs", revenue: 3800 },
  { id: "DEL-008", date: "2026-04-06", cultivator: "Kush Farms", dispensary: "Starbuds (Oxford)", driver: "DeShawn W.", status: "delivered", items: 7, weight: "1.5 lbs", revenue: 2100 },
  { id: "DEL-009", date: "2026-04-05", cultivator: "Living Soil", dispensary: "Green Standard (Starkville)", driver: "Marcus J.", status: "delivered", items: 11, weight: "2.2 lbs", revenue: 3400 },
  { id: "DEL-010", date: "2026-04-05", cultivator: "Max Harvest", dispensary: "Dabbs Dispensary (Jackson)", driver: "Tyrone B.", status: "delivered", items: 8, weight: "1.7 lbs", revenue: 2500 },
  { id: "DEL-011", date: "2026-04-05", cultivator: "74 Suns", dispensary: "Voodoo Buds (Canton)", driver: "DeShawn W.", status: "delivered", items: 13, weight: "2.6 lbs", revenue: 3600 },
  { id: "DEL-012", date: "2026-04-04", cultivator: "Black Prairie Cultivation", dispensary: "Greenwise (Starkville)", driver: "Marcus J.", status: "delivered", items: 6, weight: "1.3 lbs", revenue: 1900 },
  { id: "DEL-013", date: "2026-04-04", cultivator: "Midsouth Extract", dispensary: "Cannabis Headquarters (Tupelo)", driver: "Tyrone B.", status: "delivered", items: 10, weight: "2.1 lbs", revenue: 3100 },
  { id: "DEL-014", date: "2026-04-04", cultivator: "Hippocratic Growth", dispensary: "Rootdown (Pascagoula)", driver: "DeShawn W.", status: "delivered", items: 9, weight: "1.8 lbs", revenue: 2600 },
  { id: "DEL-015", date: "2026-04-03", cultivator: "Sea Of Green", dispensary: "Magnolia Greens (Brookhaven)", driver: "Marcus J.", status: "delivered", items: 7, weight: "1.4 lbs", revenue: 2200 },
];

export const drivers: Driver[] = [
  { id: "DRV-001", name: "Marcus Johnson", phone: "(601) 555-0142", van: "Van 1 - White Transit", status: "en-route", deliveriesToday: 3, deliveriesTotal: 847, currentRoute: "Tupelo → Meridian" },
  { id: "DRV-002", name: "DeShawn Williams", phone: "(228) 555-0198", van: "Van 2 - White Transit", status: "active", deliveriesToday: 2, deliveriesTotal: 623, currentRoute: "Bay St. Louis run" },
  { id: "DRV-003", name: "Tyrone Brown", phone: "(662) 555-0234", van: "Van 3 - White Transit", status: "active", deliveriesToday: 1, deliveriesTotal: 512 },
  { id: "DRV-004", name: "James Carter", phone: "(601) 555-0311", van: "Van 4 - White Transit", status: "off-duty", deliveriesToday: 0, deliveriesTotal: 389 },
];

export const inventory: InventoryItem[] = [
  { id: "INV-001", product: "Blue Dream Flower", cultivator: "Big River Cannabis Company", category: "Flower", quantity: 45, unit: "oz", metrcTag: "1A4060300000002000000145", metrcCompliant: true, lastUpdated: "2026-04-07" },
  { id: "INV-002", product: "OG Kush Pre-rolls", cultivator: "Southern Sky Brands", category: "Pre-rolls", quantity: 200, unit: "units", metrcTag: "1A4060300000002000000146", metrcCompliant: true, lastUpdated: "2026-04-07" },
  { id: "INV-003", product: "Sour Diesel Concentrate", cultivator: "Midsouth Extract", category: "Concentrate", quantity: 30, unit: "g", metrcTag: "1A4060300000002000000147", metrcCompliant: true, lastUpdated: "2026-04-06" },
  { id: "INV-004", product: "Gorilla Glue Flower", cultivator: "Keen Cannabis", category: "Flower", quantity: 28, unit: "oz", metrcTag: "1A4060300000002000000148", metrcCompliant: true, lastUpdated: "2026-04-07" },
  { id: "INV-005", product: "Wedding Cake Edibles", cultivator: "Boom Boom Farms", category: "Edibles", quantity: 150, unit: "units", metrcTag: "1A4060300000002000000149", metrcCompliant: false, lastUpdated: "2026-04-03" },
  { id: "INV-006", product: "Purple Haze Flower", cultivator: "74 Suns", category: "Flower", quantity: 52, unit: "oz", metrcTag: "1A4060300000002000000150", metrcCompliant: true, lastUpdated: "2026-04-07" },
  { id: "INV-007", product: "Jack Herer Tincture", cultivator: "Living Soil", category: "Tincture", quantity: 80, unit: "units", metrcTag: "1A4060300000002000000151", metrcCompliant: true, lastUpdated: "2026-04-06" },
  { id: "INV-008", product: "Girl Scout Cookies", cultivator: "Gatlin Creek Farms", category: "Flower", quantity: 15, unit: "oz", metrcTag: "1A4060300000002000000152", metrcCompliant: true, lastUpdated: "2026-04-05" },
  { id: "INV-009", product: "Pineapple Express Cart", cultivator: "Dragon Fire Farms", category: "Vape", quantity: 95, unit: "units", metrcTag: "1A4060300000002000000153", metrcCompliant: true, lastUpdated: "2026-04-07" },
  { id: "INV-010", product: "Gelato Flower", cultivator: "Max Harvest", category: "Flower", quantity: 8, unit: "oz", metrcTag: "1A4060300000002000000154", metrcCompliant: false, lastUpdated: "2026-04-02" },
];

export const revenueData: RevenueData[] = [
  { date: "Mar 1", revenue: 12400, deliveries: 8 },
  { date: "Mar 4", revenue: 15200, deliveries: 10 },
  { date: "Mar 7", revenue: 11800, deliveries: 7 },
  { date: "Mar 10", revenue: 18600, deliveries: 12 },
  { date: "Mar 13", revenue: 14300, deliveries: 9 },
  { date: "Mar 16", revenue: 21200, deliveries: 14 },
  { date: "Mar 19", revenue: 16800, deliveries: 11 },
  { date: "Mar 22", revenue: 19400, deliveries: 13 },
  { date: "Mar 25", revenue: 13600, deliveries: 8 },
  { date: "Mar 28", revenue: 22800, deliveries: 15 },
  { date: "Mar 31", revenue: 17200, deliveries: 11 },
  { date: "Apr 3", revenue: 20100, deliveries: 13 },
  { date: "Apr 5", revenue: 15800, deliveries: 10 },
  { date: "Apr 7", revenue: 18400, deliveries: 12 },
];

export const weeklyRevenue = [
  { week: "Week 1", revenue: 39400 },
  { week: "Week 2", revenue: 54100 },
  { week: "Week 3", revenue: 49800 },
  { week: "Week 4", revenue: 53600 },
  { week: "Week 5", revenue: 54300 },
];

export const topDispensaries = [
  { name: "Dabbs Dispensary (Multiple)", revenue: 28400, deliveries: 18 },
  { name: "Rootdown (Multiple)", revenue: 22100, deliveries: 14 },
  { name: "Green Magnolia (Multiple)", revenue: 18600, deliveries: 12 },
  { name: "Cultivated Wellness (Multiple)", revenue: 16200, deliveries: 10 },
  { name: "Starbuds (Multiple)", revenue: 14800, deliveries: 9 },
];

export function getStats() {
  const today = deliveries.filter(d => d.date === "2026-04-07");
  return {
    todayDeliveries: today.length,
    todayRevenue: today.reduce((sum, d) => sum + d.revenue, 0),
    activeDrivers: drivers.filter(d => d.status !== "off-duty").length,
    pendingOrders: deliveries.filter(d => d.status === "pending").length,
    totalRevenue: deliveries.reduce((sum, d) => sum + d.revenue, 0),
    totalDeliveries: deliveries.length,
    avgOrderValue: Math.round(deliveries.reduce((sum, d) => sum + d.revenue, 0) / deliveries.length),
    metrcCompliance: Math.round((inventory.filter(i => i.metrcCompliant).length / inventory.length) * 100),
  };
}
