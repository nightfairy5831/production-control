// ============================================================
// MOCK DATA - Production Control System
// ============================================================

// Types
export interface ProductionOrder {
  id: string;
  orderNumber: string;
  product: string;
  quantity: number;
  completed: number;
  unit: string;
  status: "pending" | "in_progress" | "completed" | "cancelled" | "on_hold";
  priority: "low" | "medium" | "high" | "urgent";
  startDate: string;
  endDate: string;
  line: string;
  assignee: string;
  notes: string;
}

export interface ProductionLine {
  id: string;
  name: string;
  status: "running" | "idle" | "maintenance" | "stopped";
  efficiency: number;
  currentProduct: string;
  operator: string;
  shift: string;
  temperature: number;
  speed: number;
  outputToday: number;
  targetToday: number;
  defectRate: number;
  uptime: number;
  lastMaintenance: string;
  nextMaintenance: string;
}

export interface InventoryItem {
  id: string;
  name: string;
  category: "raw_material" | "finished_product" | "packaging" | "spare_part";
  sku: string;
  currentStock: number;
  minStock: number;
  maxStock: number;
  unit: string;
  location: string;
  lastUpdated: string;
  supplier: string;
  unitCost: number;
}

export interface KPIData {
  title: string;
  value: string;
  change: number;
  changeLabel: string;
  icon: string;
}

export interface ChartDataPoint {
  name: string;
  production: number;
  target: number;
  defects: number;
}

export interface MonthlyData {
  month: string;
  production: number;
  target: number;
  efficiency: number;
}

export interface StatusDistribution {
  name: string;
  value: number;
  color: string;
}

export interface RecentActivity {
  id: string;
  action: string;
  description: string;
  timestamp: string;
  user: string;
  type: "order" | "line" | "inventory" | "system";
}

// KPI Data
export const kpiData: KPIData[] = [
  {
    title: "Total Production",
    value: "12,847",
    change: 12.5,
    changeLabel: "vs last month",
    icon: "production",
  },
  {
    title: "Efficiency Rate",
    value: "94.2%",
    change: 3.1,
    changeLabel: "vs last month",
    icon: "efficiency",
  },
  {
    title: "Active Orders",
    value: "38",
    change: -2.4,
    changeLabel: "vs last week",
    icon: "orders",
  },
  {
    title: "Defect Rate",
    value: "1.8%",
    change: -0.5,
    changeLabel: "vs last month",
    icon: "defects",
  },
];

// Weekly Production Data (for area/line chart)
export const weeklyProductionData: ChartDataPoint[] = [
  { name: "Mon", production: 1850, target: 2000, defects: 32 },
  { name: "Tue", production: 2100, target: 2000, defects: 28 },
  { name: "Wed", production: 1950, target: 2000, defects: 35 },
  { name: "Thu", production: 2200, target: 2000, defects: 22 },
  { name: "Fri", production: 2050, target: 2000, defects: 30 },
  { name: "Sat", production: 1700, target: 1500, defects: 18 },
  { name: "Sun", production: 997, target: 1000, defects: 12 },
];

// Monthly Production Data
export const monthlyProductionData: MonthlyData[] = [
  { month: "Jan", production: 42500, target: 45000, efficiency: 91.2 },
  { month: "Feb", production: 44200, target: 45000, efficiency: 92.8 },
  { month: "Mar", production: 46800, target: 45000, efficiency: 94.5 },
  { month: "Apr", production: 43100, target: 45000, efficiency: 90.1 },
  { month: "May", production: 47500, target: 46000, efficiency: 95.3 },
  { month: "Jun", production: 45900, target: 46000, efficiency: 93.7 },
  { month: "Jul", production: 48200, target: 47000, efficiency: 96.1 },
  { month: "Aug", production: 46700, target: 47000, efficiency: 94.2 },
  { month: "Sep", production: 49100, target: 48000, efficiency: 95.8 },
  { month: "Oct", production: 47800, target: 48000, efficiency: 94.9 },
  { month: "Nov", production: 50200, target: 49000, efficiency: 96.5 },
  { month: "Dec", production: 48900, target: 49000, efficiency: 95.1 },
];

// Production by Line (for bar chart)
export const productionByLine = [
  { name: "Line A", production: 3200, target: 3500, efficiency: 91.4 },
  { name: "Line B", production: 2800, target: 3000, efficiency: 93.3 },
  { name: "Line C", production: 3500, target: 3500, efficiency: 100 },
  { name: "Line D", production: 2100, target: 2500, efficiency: 84.0 },
  { name: "Line E", production: 1247, target: 1500, efficiency: 83.1 },
];

// Order Status Distribution
export const orderStatusDistribution: StatusDistribution[] = [
  { name: "Completed", value: 45, color: "#10B981" },
  { name: "In Progress", value: 28, color: "#3B82F6" },
  { name: "Pending", value: 15, color: "#F59E0B" },
  { name: "On Hold", value: 8, color: "#EF4444" },
  { name: "Cancelled", value: 4, color: "#6B7280" },
];

// Defect Types
export const defectTypeData = [
  { name: "Surface Defects", value: 35, color: "#EF4444" },
  { name: "Dimensional", value: 25, color: "#F59E0B" },
  { name: "Material", value: 20, color: "#3B82F6" },
  { name: "Assembly", value: 12, color: "#8B5CF6" },
  { name: "Other", value: 8, color: "#6B7280" },
];

// Production Orders
export const productionOrders: ProductionOrder[] = [
  {
    id: "PO-001",
    orderNumber: "ORD-2026-0142",
    product: "Steel Bracket Assembly",
    quantity: 5000,
    completed: 4850,
    unit: "units",
    status: "in_progress",
    priority: "high",
    startDate: "2026-03-15",
    endDate: "2026-04-02",
    line: "Line A",
    assignee: "Carlos Silva",
    notes: "Customer priority order - expedited delivery",
  },
  {
    id: "PO-002",
    orderNumber: "ORD-2026-0143",
    product: "Aluminum Housing Unit",
    quantity: 2000,
    completed: 2000,
    unit: "units",
    status: "completed",
    priority: "medium",
    startDate: "2026-03-10",
    endDate: "2026-03-25",
    line: "Line B",
    assignee: "Maria Santos",
    notes: "Completed ahead of schedule",
  },
  {
    id: "PO-003",
    orderNumber: "ORD-2026-0144",
    product: "Copper Wire Harness",
    quantity: 10000,
    completed: 6200,
    unit: "meters",
    status: "in_progress",
    priority: "medium",
    startDate: "2026-03-18",
    endDate: "2026-04-10",
    line: "Line C",
    assignee: "João Pereira",
    notes: "Standard production run",
  },
  {
    id: "PO-004",
    orderNumber: "ORD-2026-0145",
    product: "Plastic Injection Mold Parts",
    quantity: 15000,
    completed: 0,
    unit: "units",
    status: "pending",
    priority: "low",
    startDate: "2026-04-01",
    endDate: "2026-04-20",
    line: "Line D",
    assignee: "Ana Costa",
    notes: "Awaiting raw material delivery",
  },
  {
    id: "PO-005",
    orderNumber: "ORD-2026-0146",
    product: "Stainless Steel Shaft",
    quantity: 800,
    completed: 800,
    unit: "units",
    status: "completed",
    priority: "urgent",
    startDate: "2026-03-12",
    endDate: "2026-03-20",
    line: "Line A",
    assignee: "Pedro Oliveira",
    notes: "Rush order - delivered on time",
  },
  {
    id: "PO-006",
    orderNumber: "ORD-2026-0147",
    product: "Rubber Gasket Set",
    quantity: 20000,
    completed: 8500,
    unit: "units",
    status: "in_progress",
    priority: "high",
    startDate: "2026-03-20",
    endDate: "2026-04-15",
    line: "Line E",
    assignee: "Fernanda Lima",
    notes: "Quality check at 50% completion",
  },
  {
    id: "PO-007",
    orderNumber: "ORD-2026-0148",
    product: "Circuit Board Assembly",
    quantity: 3000,
    completed: 0,
    unit: "units",
    status: "on_hold",
    priority: "medium",
    startDate: "2026-04-05",
    endDate: "2026-04-25",
    line: "Line B",
    assignee: "Ricardo Mendes",
    notes: "On hold - waiting for component shipment",
  },
  {
    id: "PO-008",
    orderNumber: "ORD-2026-0149",
    product: "Titanium Fastener Kit",
    quantity: 6000,
    completed: 3200,
    unit: "units",
    status: "in_progress",
    priority: "medium",
    startDate: "2026-03-22",
    endDate: "2026-04-08",
    line: "Line C",
    assignee: "Luciana Souza",
    notes: "On track for deadline",
  },
  {
    id: "PO-009",
    orderNumber: "ORD-2026-0150",
    product: "Carbon Fiber Panel",
    quantity: 500,
    completed: 500,
    unit: "units",
    status: "completed",
    priority: "high",
    startDate: "2026-03-08",
    endDate: "2026-03-18",
    line: "Line A",
    assignee: "Carlos Silva",
    notes: "Premium quality batch - passed all QC",
  },
  {
    id: "PO-010",
    orderNumber: "ORD-2026-0151",
    product: "LED Module Assembly",
    quantity: 8000,
    completed: 0,
    unit: "units",
    status: "cancelled",
    priority: "low",
    startDate: "2026-04-10",
    endDate: "2026-04-30",
    line: "Line D",
    assignee: "Maria Santos",
    notes: "Cancelled by customer request",
  },
  {
    id: "PO-011",
    orderNumber: "ORD-2026-0152",
    product: "Hydraulic Valve Body",
    quantity: 1200,
    completed: 450,
    unit: "units",
    status: "in_progress",
    priority: "urgent",
    startDate: "2026-03-28",
    endDate: "2026-04-05",
    line: "Line A",
    assignee: "Pedro Oliveira",
    notes: "Urgent - client needs by Friday",
  },
  {
    id: "PO-012",
    orderNumber: "ORD-2026-0153",
    product: "Precision Gear Set",
    quantity: 4000,
    completed: 4000,
    unit: "units",
    status: "completed",
    priority: "medium",
    startDate: "2026-03-01",
    endDate: "2026-03-15",
    line: "Line B",
    assignee: "Ana Costa",
    notes: "Batch completed - awaiting shipping",
  },
];

// Production Lines
export const productionLines: ProductionLine[] = [
  {
    id: "LN-001",
    name: "Line A - CNC Machining",
    status: "running",
    efficiency: 94.5,
    currentProduct: "Steel Bracket Assembly",
    operator: "Carlos Silva",
    shift: "Morning (06:00 - 14:00)",
    temperature: 22.4,
    speed: 850,
    outputToday: 420,
    targetToday: 450,
    defectRate: 1.2,
    uptime: 97.8,
    lastMaintenance: "2026-03-15",
    nextMaintenance: "2026-04-15",
  },
  {
    id: "LN-002",
    name: "Line B - Assembly",
    status: "running",
    efficiency: 91.2,
    currentProduct: "Precision Gear Set",
    operator: "Maria Santos",
    shift: "Morning (06:00 - 14:00)",
    temperature: 21.8,
    speed: 620,
    outputToday: 380,
    targetToday: 400,
    defectRate: 2.1,
    uptime: 95.4,
    lastMaintenance: "2026-03-10",
    nextMaintenance: "2026-04-10",
  },
  {
    id: "LN-003",
    name: "Line C - Wiring",
    status: "running",
    efficiency: 96.8,
    currentProduct: "Copper Wire Harness",
    operator: "João Pereira",
    shift: "Afternoon (14:00 - 22:00)",
    temperature: 23.1,
    speed: 1200,
    outputToday: 1850,
    targetToday: 1900,
    defectRate: 0.8,
    uptime: 98.5,
    lastMaintenance: "2026-03-20",
    nextMaintenance: "2026-04-20",
  },
  {
    id: "LN-004",
    name: "Line D - Injection Molding",
    status: "maintenance",
    efficiency: 0,
    currentProduct: "—",
    operator: "Maintenance Team",
    shift: "—",
    temperature: 18.5,
    speed: 0,
    outputToday: 0,
    targetToday: 0,
    defectRate: 0,
    uptime: 0,
    lastMaintenance: "2026-03-30",
    nextMaintenance: "2026-04-30",
  },
  {
    id: "LN-005",
    name: "Line E - Rubber Processing",
    status: "running",
    efficiency: 88.3,
    currentProduct: "Rubber Gasket Set",
    operator: "Fernanda Lima",
    shift: "Morning (06:00 - 14:00)",
    temperature: 25.6,
    speed: 950,
    outputToday: 520,
    targetToday: 600,
    defectRate: 3.2,
    uptime: 92.1,
    lastMaintenance: "2026-03-05",
    nextMaintenance: "2026-04-05",
  },
];

// Inventory Items
export const inventoryItems: InventoryItem[] = [
  {
    id: "INV-001",
    name: "Steel Sheet (2mm)",
    category: "raw_material",
    sku: "RM-STL-002",
    currentStock: 12500,
    minStock: 5000,
    maxStock: 25000,
    unit: "kg",
    location: "Warehouse A - Section 1",
    lastUpdated: "2026-03-30",
    supplier: "MetalCorp Brazil",
    unitCost: 4.50,
  },
  {
    id: "INV-002",
    name: "Aluminum Rod (10mm)",
    category: "raw_material",
    sku: "RM-ALU-010",
    currentStock: 3200,
    minStock: 2000,
    maxStock: 10000,
    unit: "meters",
    location: "Warehouse A - Section 2",
    lastUpdated: "2026-03-29",
    supplier: "AluTech Ltda",
    unitCost: 8.75,
  },
  {
    id: "INV-003",
    name: "Copper Wire (1.5mm)",
    category: "raw_material",
    sku: "RM-COP-015",
    currentStock: 8900,
    minStock: 3000,
    maxStock: 15000,
    unit: "meters",
    location: "Warehouse B - Section 1",
    lastUpdated: "2026-03-31",
    supplier: "WireMax",
    unitCost: 12.30,
  },
  {
    id: "INV-004",
    name: "Plastic Pellets (ABS)",
    category: "raw_material",
    sku: "RM-PLS-ABS",
    currentStock: 1800,
    minStock: 2500,
    maxStock: 8000,
    unit: "kg",
    location: "Warehouse B - Section 3",
    lastUpdated: "2026-03-28",
    supplier: "PolyBrasil",
    unitCost: 3.20,
  },
  {
    id: "INV-005",
    name: "Rubber Compound",
    category: "raw_material",
    sku: "RM-RBR-001",
    currentStock: 4500,
    minStock: 2000,
    maxStock: 10000,
    unit: "kg",
    location: "Warehouse B - Section 2",
    lastUpdated: "2026-03-30",
    supplier: "FlexRubber SA",
    unitCost: 6.80,
  },
  {
    id: "INV-006",
    name: "Steel Bracket Assembly",
    category: "finished_product",
    sku: "FP-SBA-001",
    currentStock: 4850,
    minStock: 500,
    maxStock: 8000,
    unit: "units",
    location: "Finished Goods - Bay 1",
    lastUpdated: "2026-03-31",
    supplier: "—",
    unitCost: 25.00,
  },
  {
    id: "INV-007",
    name: "Aluminum Housing Unit",
    category: "finished_product",
    sku: "FP-AHU-001",
    currentStock: 2000,
    minStock: 300,
    maxStock: 4000,
    unit: "units",
    location: "Finished Goods - Bay 2",
    lastUpdated: "2026-03-25",
    supplier: "—",
    unitCost: 45.50,
  },
  {
    id: "INV-008",
    name: "Precision Gear Set",
    category: "finished_product",
    sku: "FP-PGS-001",
    currentStock: 4000,
    minStock: 500,
    maxStock: 6000,
    unit: "units",
    location: "Finished Goods - Bay 3",
    lastUpdated: "2026-03-15",
    supplier: "—",
    unitCost: 32.00,
  },
  {
    id: "INV-009",
    name: "Cardboard Box (Large)",
    category: "packaging",
    sku: "PK-CBX-L01",
    currentStock: 15000,
    minStock: 5000,
    maxStock: 30000,
    unit: "units",
    location: "Warehouse C - Section 1",
    lastUpdated: "2026-03-27",
    supplier: "PackBrasil",
    unitCost: 1.20,
  },
  {
    id: "INV-010",
    name: "Foam Insert (Custom)",
    category: "packaging",
    sku: "PK-FIM-C01",
    currentStock: 7200,
    minStock: 3000,
    maxStock: 15000,
    unit: "units",
    location: "Warehouse C - Section 2",
    lastUpdated: "2026-03-29",
    supplier: "PackBrasil",
    unitCost: 2.50,
  },
  {
    id: "INV-011",
    name: "CNC Cutting Tool Set",
    category: "spare_part",
    sku: "SP-CNC-TS1",
    currentStock: 45,
    minStock: 20,
    maxStock: 100,
    unit: "sets",
    location: "Maintenance Storage",
    lastUpdated: "2026-03-25",
    supplier: "ToolMaster Inc",
    unitCost: 350.00,
  },
  {
    id: "INV-012",
    name: "Conveyor Belt (5m)",
    category: "spare_part",
    sku: "SP-CVB-5M1",
    currentStock: 8,
    minStock: 5,
    maxStock: 20,
    unit: "units",
    location: "Maintenance Storage",
    lastUpdated: "2026-03-20",
    supplier: "IndParts Ltda",
    unitCost: 780.00,
  },
];

// Recent Activity
export const recentActivities: RecentActivity[] = [
  {
    id: "ACT-001",
    action: "Order Completed",
    description: "ORD-2026-0143 (Aluminum Housing Unit) - All 2,000 units produced",
    timestamp: "2026-03-31 08:45",
    user: "Maria Santos",
    type: "order",
  },
  {
    id: "ACT-002",
    action: "Maintenance Started",
    description: "Line D - Injection Molding scheduled maintenance initiated",
    timestamp: "2026-03-31 07:30",
    user: "Maintenance Team",
    type: "line",
  },
  {
    id: "ACT-003",
    action: "Low Stock Alert",
    description: "Plastic Pellets (ABS) below minimum threshold - 1,800/2,500 kg",
    timestamp: "2026-03-31 07:15",
    user: "System",
    type: "inventory",
  },
  {
    id: "ACT-004",
    action: "Quality Check Passed",
    description: "Batch #4821 of Steel Bracket Assembly passed QC inspection",
    timestamp: "2026-03-31 06:50",
    user: "Quality Inspector",
    type: "order",
  },
  {
    id: "ACT-005",
    action: "New Order Created",
    description: "ORD-2026-0152 (Hydraulic Valve Body) - Priority: Urgent",
    timestamp: "2026-03-30 16:20",
    user: "Admin",
    type: "order",
  },
  {
    id: "ACT-006",
    action: "Shift Change",
    description: "Line C transitioned from morning to afternoon shift",
    timestamp: "2026-03-30 14:00",
    user: "System",
    type: "line",
  },
  {
    id: "ACT-007",
    action: "Inventory Received",
    description: "Copper Wire (1.5mm) - 5,000 meters received from WireMax",
    timestamp: "2026-03-30 11:30",
    user: "Warehouse",
    type: "inventory",
  },
  {
    id: "ACT-008",
    action: "Order Cancelled",
    description: "ORD-2026-0151 (LED Module Assembly) cancelled per customer request",
    timestamp: "2026-03-30 10:15",
    user: "Admin",
    type: "order",
  },
];

// Shift Performance Data
export const shiftPerformance = [
  { shift: "Morning", efficiency: 95.2, output: 4200, defects: 52 },
  { shift: "Afternoon", efficiency: 92.8, output: 3800, defects: 68 },
  { shift: "Night", efficiency: 89.5, output: 3200, defects: 85 },
];

// Report summary data
export const reportSummary = {
  totalProductionThisMonth: 48900,
  totalProductionLastMonth: 50200,
  averageEfficiency: 94.2,
  totalDefects: 892,
  totalOrders: 100,
  completedOrders: 45,
  onTimeDelivery: 92.5,
  averageCycleTime: 4.2,
  topProduct: "Copper Wire Harness",
  topLine: "Line C - Wiring",
  totalWasteKg: 245,
  costPerUnit: 18.50,
};
