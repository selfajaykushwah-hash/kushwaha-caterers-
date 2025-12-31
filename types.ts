
export enum EventStatus {
  UPCOMING = 'Upcoming',
  COMPLETED = 'Completed',
  CANCELLED = 'Cancelled'
}

export enum InventoryCategory {
  KIRANA = 'Kirana (Grocery)',
  DAIRY = 'Dairy (Dery) & Milk',
  VEGETABLES = 'Sabji (Vegetables)',
  MEAT = 'Meat & Poultry',
  DISPOSABLES = 'Disposables'
}

export enum StaffRole {
  CHEF = 'Head Chef',
  COOK = 'Cook',
  WAITER = 'Waiter/Server',
  CLEANER = 'Cleaner',
  MANAGER = 'Manager',
  HR = 'HR Admin'
}

export interface AttendanceRecord {
  id: string;
  date: string; // YYYY-MM-DD
  checkIn: string; // ISO Timestamp
  checkOut?: string; // ISO Timestamp
  duration?: number; // Hours worked
}

export interface MenuItem {
  name: string;
  description?: string;
  isSelected?: boolean; // Track if customer selected this item
}

export interface MenuSection {
  categoryName: string;
  items: MenuItem[];
}

export interface GeneratedMenu {
  theme: string;
  sections: MenuSection[];
  estimatedCostPerPlate?: number;
}

export interface BudgetBreakdown {
  materialCost: number;
  laborCost: number;
  overheadCost: number;
  profitMargin: number;
  pricePerPlate: number;
  totalEventCost: number;
}

export interface FinancialTransaction {
  id: string;
  description: string;
  amount: number;
  type: 'ADDITIONAL_COST' | 'ADDITIONAL_INCOME';
  date: string;
}

export interface ShoppingListItem {
  name: string;
  category: string;
  quantity: number;
  unit: string;
  notes?: string;
}

export interface EventTask {
  id: string;
  description: string;
  isCompleted: boolean;
  assignedTo?: string; // Staff ID: If null, it's a shared team task
}

export interface CateringEvent {
  id: string;
  clientName: string;
  date: string;
  guestCount: number;
  type: string;
  status: EventStatus;
  location: string;
  
  // Initial Booking Menu Details
  bookingMenuText?: string;
  bookingMenuImage?: string; // Base64 string for the image

  menu?: GeneratedMenu;
  shoppingList?: ShoppingListItem[];
  budget?: BudgetBreakdown;
  assignedStaffIds: string[];
  teamLeaderId?: string;
  checklist?: EventTask[];
  financials?: {
    transactions: FinancialTransaction[];
  };
}

export interface StaffMember {
  id: string;
  name: string;
  role: StaffRole;
  phone: string;
  email?: string; // Login ID
  password?: string; // Login Password
  isAvailable: boolean;
  unavailabilityDates?: string[]; // Array of ISO date strings (YYYY-MM-DD) for days off
  attendanceHistory?: AttendanceRecord[];
}

export interface InventoryItem {
  id: string;
  name: string;
  category: InventoryCategory;
  quantity: number;
  unit: string;
  minThreshold: number;
  currentRate?: number; // Price per unit in INR
}
