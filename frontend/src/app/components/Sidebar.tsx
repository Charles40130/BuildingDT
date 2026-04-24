import { Building2, LayoutDashboard, Activity, AlertTriangle, Settings, Users, Menu, ChevronLeft } from 'lucide-react';
import { useState } from 'react';

import { useNavigate, useLocation } from 'react-router';

export function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'sensors', icon: Activity, label: 'Sensors' },
    { id: 'alerts', icon: AlertTriangle, label: 'Alerts' },
    { id: 'occupancy', icon: Users, label: 'Occupancy' },
    { id: 'settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <div
      className="h-screen flex flex-col transition-all duration-300"
      style={{
        width: isCollapsed ? '72px' : '240px',
        backgroundColor: '#0F172A',
        borderRight: '1px solid #1E293B'
      }}
    >
      <div className="p-6 flex items-center justify-between">
        {!isCollapsed && (
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#3A86FF' }}>
              <Building2 className="w-5 h-5" style={{ color: '#F8FAFC' }} />
            </div>
            <span style={{ color: '#F8FAFC', fontWeight: 600 }}>BuildingDT</span>
          </div>
        )}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-1.5 rounded-lg hover:bg-[#1E293B] transition-colors"
        >
          {isCollapsed ? (
            <Menu className="w-5 h-5" style={{ color: '#94A3B8' }} />
          ) : (
            <ChevronLeft className="w-5 h-5" style={{ color: '#94A3B8' }} />
          )}
        </button>
      </div>

      <nav className="flex-1 px-3 mt-8">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname.includes(item.id);

          return (
            <button
              key={item.id}
              onClick={() => navigate(`/${item.id}`)}
              className="w-full flex items-center gap-3 px-3 py-3 mb-2 rounded-lg transition-all"
              style={{
                backgroundColor: isActive ? '#3A86FF' : 'transparent',
                color: isActive ? '#F8FAFC' : '#94A3B8',
              }}
            >
              <Icon className="w-5 h-5 flex-shrink-0" />
              {!isCollapsed && <span>{item.label}</span>}
            </button>
          );
        })}
      </nav>

      {!isCollapsed && (
        <div className="p-4 m-3 rounded-xl" style={{ backgroundColor: '#1E293B' }}>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#00C9A7' }}></div>
            <span style={{ color: '#F8FAFC', fontSize: '14px' }}>System Online</span>
          </div>
          <p style={{ color: '#94A3B8', fontSize: '12px' }}>All sensors operational</p>
        </div>
      )}
    </div>
  );
}
