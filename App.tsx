
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Appointments from './components/Appointments';
import MenuGenerator from './components/MenuGenerator';
import StaffManagement from './components/StaffManagement';
import Inventory from './components/Inventory';
import Finance from './components/Finance';
import StaffPortal from './components/StaffPortal';
import { CateringEvent, InventoryItem, StaffMember, EventStatus, InventoryCategory, StaffRole } from './types';
import { ChefHat, Smartphone, ShieldCheck, LogIn, Mail, Lock, Eye, EyeOff } from 'lucide-react';

// Initial Mock Data
const INITIAL_EVENTS: CateringEvent[] = [
  {
    id: '1',
    clientName: 'Sharma Wedding',
    date: '2024-11-15',
    guestCount: 500,
    type: 'Wedding',
    status: EventStatus.UPCOMING,
    location: 'Grand Palace Hall',
    assignedStaffIds: ['s1', 's2'],
    teamLeaderId: 's3',
    checklist: [
      { id: 't1', description: 'Confirm Hall Entry Time', isCompleted: true },
      { id: 't2', description: 'Welcome Drinks Setup', isCompleted: false },
      { id: 't3', description: 'Varmala Stage Snacks', isCompleted: false },
      { id: 't4', description: 'Main Buffet Counter Arrangement', isCompleted: false },
    ]
  },
  {
    id: '2',
    clientName: 'TechCorp Annual Meet',
    date: '2024-10-20',
    guestCount: 120,
    type: 'Corporate',
    status: EventStatus.COMPLETED,
    location: 'Tech Park Center',
    assignedStaffIds: [],
    checklist: [
      { id: 't1', description: 'Morning Coffee Station', isCompleted: true },
      { id: 't2', description: 'Water Bottles on Tables', isCompleted: true },
      { id: 't3', description: 'Buffet Lunch Setup', isCompleted: true },
    ]
  }
];

const INITIAL_INVENTORY: InventoryItem[] = [
  { id: 'i1', name: 'Basmati Rice', category: InventoryCategory.KIRANA, quantity: 50, unit: 'kg', minThreshold: 20, currentRate: 120 },
  { id: 'i2', name: 'Sunflower Oil', category: InventoryCategory.KIRANA, quantity: 5, unit: 'L', minThreshold: 10, currentRate: 140 },
  { id: 'i3', name: 'Paneer', category: InventoryCategory.DAIRY, quantity: 2, unit: 'kg', minThreshold: 5, currentRate: 380 },
  { id: 'i4', name: 'Potatoes', category: InventoryCategory.VEGETABLES, quantity: 100, unit: 'kg', minThreshold: 20, currentRate: 25 },
];

const INITIAL_STAFF: StaffMember[] = [
  { id: 's1', name: 'Ramesh Gupta', role: StaffRole.CHEF, phone: '9876543210', email: 'ramesh@kushwaha.com', password: '123', isAvailable: true, unavailabilityDates: [], attendanceHistory: [] },
  { id: 's2', name: 'Suresh Kumar', role: StaffRole.COOK, phone: '9876543211', email: 'suresh@kushwaha.com', password: '123', isAvailable: true, unavailabilityDates: [], attendanceHistory: [] },
  { id: 's3', name: 'Anita Singh', role: StaffRole.MANAGER, phone: '9876543212', email: 'anita@kushwaha.com', password: '123', isAvailable: true, unavailabilityDates: [], attendanceHistory: [] },
  { id: 's4', name: 'Vikram HR', role: StaffRole.HR, phone: '9876543213', email: 'hr@kushwaha.com', password: '123', isAvailable: true, unavailabilityDates: [], attendanceHistory: [] },
];

const App: React.FC = () => {
  // Auth State
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState<'admin' | 'staff' | null>(null);
  const [currentUser, setCurrentUser] = useState<StaffMember | null>(null);
  
  // Login Form State
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // App Data
  const [activeTab, setActiveTab] = useState('dashboard');
  const [events, setEvents] = useState<CateringEvent[]>(INITIAL_EVENTS);
  const [inventory, setInventory] = useState<InventoryItem[]>(INITIAL_INVENTORY);
  const [staff, setStaff] = useState<StaffMember[]>(INITIAL_STAFF);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');

    // 1. Check for Hardcoded Admin
    if (email === 'admin@kushwaha.com' && password === 'admin123') {
      setIsAuthenticated(true);
      setUserRole('admin');
      return;
    }

    // 2. Check for Staff/HR Credentials in Database
    const foundStaff = staff.find(s => s.email === email && s.password === password);
    if (foundStaff) {
      setIsAuthenticated(true);
      setCurrentUser(foundStaff);

      // Logic: Managers and HR get Admin Panel access. Others get Mobile App.
      if (foundStaff.role === StaffRole.MANAGER || foundStaff.role === StaffRole.HR) {
        setUserRole('admin');
      } else {
        setUserRole('staff');
      }
      return;
    }

    setLoginError('Invalid Email ID or Password.');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUserRole(null);
    setCurrentUser(null);
    setEmail('');
    setPassword('');
    setActiveTab('dashboard');
  };

  const renderAdminContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard events={events} inventory={inventory} staff={staff} onNavigate={setActiveTab} />;
      case 'appointments':
        return <Appointments events={events} setEvents={setEvents} staff={staff} />;
      case 'menu-generator':
        return <MenuGenerator events={events} setEvents={setEvents} />;
      case 'finance':
        return <Finance events={events} setEvents={setEvents} />;
      case 'staff':
        return <StaffManagement staff={staff} setStaff={setStaff} events={events} setEvents={setEvents} />;
      case 'inventory':
        return <Inventory inventory={inventory} setInventory={setInventory} events={events} />;
      case 'staff-portal':
         // Admin preview - passes current user if available, or first staff member
        return <StaffPortal staff={staff} setStaff={setStaff} events={events} setEvents={setEvents} onGoBack={() => setActiveTab('dashboard')} currentUser={currentUser || staff[0]} />;
      default:
        return <Dashboard events={events} inventory={inventory} staff={staff} onNavigate={setActiveTab} />;
    }
  };

  // --- VIEW 1: LOGIN SCREEN ---
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-6 relative overflow-hidden">
        {/* Background Decoration */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 opacity-10">
           <ChefHat className="absolute top-10 left-10 text-white w-64 h-64 transform -rotate-12" />
           <Smartphone className="absolute bottom-10 right-10 text-white w-64 h-64 transform rotate-12" />
        </div>

        <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-2xl relative z-10">
          <div className="flex flex-col items-center mb-8">
             <div className="inline-flex items-center justify-center w-16 h-16 bg-slate-900 rounded-full mb-4 shadow-lg border-2 border-orange-500">
               <ChefHat className="text-white w-8 h-8" />
             </div>
             <h1 className="text-2xl font-black text-slate-800 tracking-tight text-center">KUSHWAHA CATERERS</h1>
             <p className="text-slate-500 text-sm">Management & Staff Login</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            {loginError && (
              <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg border border-red-200 text-center font-medium">
                {loginError}
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-gray-600 uppercase mb-2 ml-1">Login ID (Email)</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="user@kushwaha.com"
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-800 focus:bg-white focus:ring-2 focus:ring-orange-500 outline-none transition-all"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-600 uppercase mb-2 ml-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input 
                  type={showPassword ? 'text' : 'password'} 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="•••••••"
                  className="w-full pl-10 pr-10 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-800 focus:bg-white focus:ring-2 focus:ring-orange-500 outline-none transition-all"
                  required
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff size={18}/> : <Eye size={18}/>}
                </button>
              </div>
            </div>

            <button 
              type="submit"
              className="w-full bg-slate-900 text-white font-bold py-3 rounded-xl shadow-lg hover:bg-black hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
            >
              <LogIn size={20} />
              Login
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-gray-100 text-center">
            <p className="text-xs text-gray-400">
              Demo HR: <span className="font-mono text-gray-600">hr@kushwaha.com</span> / <span className="font-mono text-gray-600">123</span>
            </p>
            <p className="text-[10px] text-gray-300 mt-2">Contact Manager to reset staff password.</p>
          </div>
        </div>
      </div>
    );
  }

  // --- VIEW 2: STAFF MOBILE PORTAL ---
  // Only shown to non-admin roles (Cook, Waiter, Chef, Cleaner)
  if (userRole === 'staff') {
    return (
      <StaffPortal 
        staff={staff} 
        setStaff={setStaff} 
        events={events} 
        setEvents={setEvents} 
        onGoBack={handleLogout}
        currentUser={currentUser}
      />
    );
  }

  // --- VIEW 3: ADMIN DASHBOARD ---
  // Shown to Admin, Managers, and HR
  return (
    <div className="flex min-h-screen bg-gray-50 font-sans">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onLogout={handleLogout} 
      />
      <main className="ml-64 flex-1 transition-all duration-300">
        {renderAdminContent()}
      </main>
    </div>
  );
};

export default App;
