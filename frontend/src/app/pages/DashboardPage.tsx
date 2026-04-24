import { Thermometer, Droplets, Wind, Zap, Users, Gauge, Sun } from 'lucide-react';
import { useNavigate } from 'react-router';
import { SensorCard } from '../components/SensorCard';
import { BuildingVisualization } from '../components/BuildingVisualization';
import { AlertsPanel } from '../components/AlertsPanel';
import { useSensorData } from '../../hooks/useSensorData';

export function DashboardPage() {
  const navigate = useNavigate();
  const { sensors, loading } = useSensorData();

  const getIcon = (type: string) => {
    switch (type) {
      case 'temperature': return Thermometer;
      case 'humidity': return Droplets;
      case 'co2': return Wind;
      case 'energy': return Zap;
      case 'occupancy': return Users;
      case 'lighting': return Sun;
      default: return Gauge;
    }
  };

  // Check if we have an active alert for this sensor from its thresholds
  const getStatus = (sensor: any) => {
    if (sensor.last_value == null) return 'normal';
    if (sensor.threshold_max && sensor.last_value > sensor.threshold_max) return 'critical';
    if (sensor.threshold_min && sensor.last_value < sensor.threshold_min) return 'warning';
    return 'normal';
  };

  const sensorData = sensors.slice(0, 6).map((sensor) => ({
    icon: getIcon(sensor.type),
    title: sensor.name,
    value: sensor.last_value != null ? sensor.last_value.toString() : '--',
    unit: sensor.unit,
    status: getStatus(sensor) as 'normal' | 'warning' | 'critical',
    zone: `Room ${sensor.room_id}`,
  }));

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 style={{ color: '#F8FAFC', fontSize: '28px', marginBottom: '8px' }}>
          Facility Dashboard
        </h1>
        <p style={{ color: '#94A3B8' }}>
          Real-time monitoring of building systems and IoT sensors
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {sensorData.map((sensor, index) => (
          <SensorCard key={index} {...sensor} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <BuildingVisualization />

          {/* Quick Room Access */}
          <div
            className="p-6 rounded-xl mt-6"
            style={{
              backgroundColor: '#1E293B',
              border: '1px solid #334155'
            }}
          >
            <h3 className="mb-4" style={{ color: '#F8FAFC', fontSize: '18px' }}>Quick Room Access</h3>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => navigate('/room/1')}
                className="p-4 rounded-lg text-left transition-all hover:translate-y-[-2px]"
                style={{
                  backgroundColor: '#0F172A',
                  border: '1px solid #334155',
                }}
              >
                <p style={{ color: '#F8FAFC', marginBottom: '4px' }}>Conference Room 204</p>
                <p style={{ color: '#94A3B8', fontSize: '12px' }}>Floor 2 • 5/8 occupied</p>
              </button>
              <button
                onClick={() => navigate('/room/2')}
                className="p-4 rounded-lg text-left transition-all hover:translate-y-[-2px]"
                style={{
                  backgroundColor: '#0F172A',
                  border: '1px solid #334155',
                }}
              >
                <p style={{ color: '#F8FAFC', marginBottom: '4px' }}>Meeting Room 301</p>
                <p style={{ color: '#94A3B8', fontSize: '12px' }}>Floor 3 • Available</p>
              </button>
            </div>
          </div>
        </div>
        <div>
          <AlertsPanel />
        </div>
      </div>
    </div>
  );
}
