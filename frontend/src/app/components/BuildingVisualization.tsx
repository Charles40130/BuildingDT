import { Layers } from 'lucide-react';

export function BuildingVisualization() {
  const floors = [
    { id: 5, name: 'Floor 5', occupancy: 45, temp: 22, active: true },
    { id: 4, name: 'Floor 4', occupancy: 67, temp: 23, active: true },
    { id: 3, name: 'Floor 3', occupancy: 82, temp: 21, active: false },
    { id: 2, name: 'Floor 2', occupancy: 91, temp: 24, active: true },
    { id: 1, name: 'Floor 1', occupancy: 73, temp: 22, active: false },
  ];

  return (
    <div
      className="p-6 rounded-xl"
      style={{
        backgroundColor: '#1E293B',
        border: '1px solid #334155'
      }}
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Layers className="w-5 h-5" style={{ color: '#3A86FF' }} />
          <h3 style={{ color: '#F8FAFC', fontSize: '18px' }}>Building Overview</h3>
        </div>
        <button
          className="px-4 py-2 rounded-lg transition-colors"
          style={{
            backgroundColor: '#3A86FF',
            color: '#F8FAFC'
          }}
        >
          3D View
        </button>
      </div>

      <div className="space-y-3">
        {floors.map((floor) => (
          <div
            key={floor.id}
            className="p-4 rounded-lg transition-all cursor-pointer"
            style={{
              backgroundColor: floor.active ? '#334155' : '#0F172A',
              border: floor.active ? '2px solid #3A86FF' : '1px solid #334155',
            }}
          >
            <div className="flex items-center justify-between mb-2">
              <span style={{ color: '#F8FAFC' }}>{floor.name}</span>
              {floor.active && (
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#3A86FF' }}></div>
              )}
            </div>

            <div className="flex items-center gap-6">
              <div>
                <p style={{ color: '#94A3B8', fontSize: '12px' }}>Occupancy</p>
                <div className="flex items-center gap-2 mt-1">
                  <div
                    className="h-1.5 rounded-full"
                    style={{
                      width: '60px',
                      backgroundColor: '#0F172A',
                    }}
                  >
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        width: `${floor.occupancy}%`,
                        backgroundColor: floor.occupancy > 80 ? '#FFBE0B' : '#00C9A7'
                      }}
                    ></div>
                  </div>
                  <span style={{ color: '#F8FAFC', fontSize: '12px' }}>{floor.occupancy}%</span>
                </div>
              </div>

              <div>
                <p style={{ color: '#94A3B8', fontSize: '12px' }}>Temperature</p>
                <p style={{ color: '#F8FAFC', fontSize: '14px', marginTop: '4px' }}>{floor.temp}°C</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
