import { AlertTriangle, AlertCircle, Info } from 'lucide-react';

export function AlertsPanel() {
  const alerts = [
    {
      id: 1,
      type: 'critical',
      message: 'HVAC system pressure exceeds threshold',
      zone: 'Floor 2 - Zone A',
      time: '2 min ago',
    },
    {
      id: 2,
      type: 'warning',
      message: 'High occupancy detected in conference room',
      zone: 'Floor 4 - Zone C',
      time: '15 min ago',
    },
    {
      id: 3,
      type: 'info',
      message: 'Scheduled maintenance reminder',
      zone: 'All Zones',
      time: '1 hour ago',
    },
  ];

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'critical':
        return { Icon: AlertTriangle, color: '#FF006E', bg: 'rgba(255, 0, 110, 0.1)' };
      case 'warning':
        return { Icon: AlertCircle, color: '#FFBE0B', bg: 'rgba(255, 190, 11, 0.1)' };
      default:
        return { Icon: Info, color: '#3A86FF', bg: 'rgba(58, 134, 255, 0.1)' };
    }
  };

  return (
    <div
      className="p-6 rounded-xl"
      style={{
        backgroundColor: '#1E293B',
        border: '1px solid #334155'
      }}
    >
      <div className="flex items-center justify-between mb-6">
        <h3 style={{ color: '#F8FAFC', fontSize: '18px' }}>Recent Alerts</h3>
        <button style={{ color: '#3A86FF', fontSize: '14px' }}>View All</button>
      </div>

      <div className="space-y-3">
        {alerts.map((alert) => {
          const { Icon, color, bg } = getAlertIcon(alert.type);

          return (
            <div
              key={alert.id}
              className="p-4 rounded-lg"
              style={{ backgroundColor: '#0F172A' }}
            >
              <div className="flex gap-3">
                <div
                  className="p-2 rounded-lg flex-shrink-0"
                  style={{
                    backgroundColor: bg,
                    height: 'fit-content'
                  }}
                >
                  <Icon className="w-4 h-4" style={{ color }} />
                </div>

                <div className="flex-1">
                  <p style={{ color: '#F8FAFC', marginBottom: '4px' }}>{alert.message}</p>
                  <div className="flex items-center gap-4">
                    <span style={{ color: '#94A3B8', fontSize: '12px' }}>{alert.zone}</span>
                    <span style={{ color: '#94A3B8', fontSize: '12px' }}>•</span>
                    <span style={{ color: '#94A3B8', fontSize: '12px' }}>{alert.time}</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
