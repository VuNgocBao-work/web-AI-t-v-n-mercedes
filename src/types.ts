export interface CompetitorData {
  brand: string;
  model: string;
  price: number;
  engine: string;
  horsepower: number;
  acceleration: string;
  description: string;
}

export interface Car {
  id: string;
  name: string;
  series: string; // "C-Class" | "E-Class" | "S-Class" | "GLC" | "GLE" | "GLS" | "EQ" | "AMG"
  price: number; // in VND
  engine: string;
  horsepower: number;
  torque: number; // in Nm
  acceleration: string; // e.g., "5.3s (0-100 km/h)"
  topSpeed: number; // in km/h
  transmission: string;
  fuelType: "Xăng" | "Dầu" | "Điện" | "Hybrid";
  image: string; // URL
  exteriorColor: string;
  interiorColor: string;
  description: string;
  features: string[];
  inStock: boolean;
  stockCount: number;
  promo: string;
  bookingFee: number; // in VND, e.g. 50,000,000
  competitor: CompetitorData;
}

export interface CartItem {
  car: Car;
  exteriorColor: string;
  interiorColor: string;
  quantity: number;
}

export interface ChatMessage {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp: string;
  suggestedCards?: string[]; // Car IDs suggested
}

export interface N8NWorkflowNode {
  id: string;
  label: string;
  type: "webhook" | "ai-router" | "crm" | "notifier" | "gsheet" | "success";
  status: "idle" | "running" | "completed" | "failed";
  message?: string;
}

export interface BookingDetails {
  fullName: string;
  email: string;
  phone: string;
  showroom: string;
  paymentMethod: "bank_transfer" | "credit_card" | "installment";
  deliveryType: "showroom" | "home";
}
