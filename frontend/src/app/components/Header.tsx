import { Bell, Search, User } from 'lucide-react';

export function Header() {
  return (
    <div
      className="h-16 px-8 flex items-center justify-between"
      style={{
        backgroundColor: '#0F172A',
        borderBottom: '1px solid #1E293B'
      }}
    >
      <div className="flex-1 max-w-xl">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5" style={{ color: '#94A3B8' }} />
          <input
            type="text"
            placeholder="Search sensors, zones, alerts..."
            className="w-full pl-10 pr-4 py-2 rounded-lg outline-none transition-colors"
            style={{
              backgroundColor: '#1E293B',
              color: '#F8FAFC',
              border: '1px solid #334155',
            }}
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="relative p-2 rounded-lg hover:bg-[#1E293B] transition-colors">
          <Bell className="w-5 h-5" style={{ color: '#94A3B8' }} />
          <div className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full" style={{ backgroundColor: '#FF006E' }}></div>
        </button>

        <div className="w-px h-6" style={{ backgroundColor: '#334155' }}></div>

        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: '#334155' }}>
            <User className="w-4 h-4" style={{ color: '#94A3B8' }} />
          </div>
          <div>
            <p style={{ color: '#F8FAFC', fontSize: '14px' }}>Admin User</p>
            <p style={{ color: '#94A3B8', fontSize: '12px' }}>Facility Manager</p>
          </div>
        </div>
      </div>
    </div>
  );
}
