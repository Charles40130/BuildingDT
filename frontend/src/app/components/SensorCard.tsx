import { LucideIcon } from 'lucide-react';

interface SensorCardProps {
  icon: LucideIcon;
  title: string;
  value: string;
  unit: string;
  status: 'normal' | 'warning' | 'critical';
  change?: string;
  zone: string;
}

export function SensorCard({ icon: Icon, title, value, unit, status, change, zone }: SensorCardProps) {
  const statusColors = {
    normal: '#00C9A7',
    warning: '#FFBE0B',
    critical: '#FF006E',
  };

  const statusBgColors = {
    normal: 'rgba(0, 201, 167, 0.1)',
    warning: 'rgba(255, 190, 11, 0.1)',
    critical: 'rgba(255, 0, 110, 0.1)',
  };

  return (
    <div
      className="p-6 rounded-xl transition-all hover:translate-y-[-2px]"
      style={{
        backgroundColor: '#1E293B',
        border: '1px solid #334155'
      }}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="p-2.5 rounded-lg" style={{ backgroundColor: '#334155' }}>
          <Icon className="w-5 h-5" style={{ color: '#94A3B8' }} />
        </div>
        <div
          className="px-2 py-1 rounded"
          style={{
            backgroundColor: statusBgColors[status],
            color: statusColors[status],
            fontSize: '12px'
          }}
        >
          {status.toUpperCase()}
        </div>
      </div>

      <div className="mb-4">
        <p style={{ color: '#94A3B8', fontSize: '14px', marginBottom: '8px' }}>{title}</p>
        <div className="flex items-baseline gap-2">
          <span style={{ color: '#F8FAFC', fontSize: '32px', fontWeight: 600 }}>{value}</span>
          <span style={{ color: '#94A3B8', fontSize: '16px' }}>{unit}</span>
        </div>
      </div>

      <div className="flex items-center justify-between pt-4" style={{ borderTop: '1px solid #334155' }}>
        <span style={{ color: '#94A3B8', fontSize: '12px' }}>{zone}</span>
        {change && (
          <span
            style={{
              color: change.startsWith('+') ? statusColors.critical : statusColors.normal,
              fontSize: '12px'
            }}
          >
            {change}
          </span>
        )}
      </div>
    </div>
  );
}
