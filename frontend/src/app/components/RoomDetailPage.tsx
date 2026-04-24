import { ChevronRight, Thermometer, Droplets, Wind, Users, Sun, Zap, Settings, Calendar } from 'lucide-react';
import { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';

interface RoomDetailPageProps {
  onBack: () => void;
}

export function RoomDetailPage({ onBack }: RoomDetailPageProps) {
  const [selectedTimeRange, setSelectedTimeRange] = useState('24H');
  const [selectedSensor, setSelectedSensor] = useState('temperature');

  const sensorData = [
    {
      id: 'temperature',
      icon: Thermometer,
      name: 'Temperature',
      value: '22.4',
      unit: '°C',
      status: 'normal' as const,
      current: 22.4,
      min: 20,
      max: 24,
    },
    {
      id: 'humidity',
      icon: Droplets,
      name: 'Humidity',
      value: '55',
      unit: '%',
      status: 'normal' as const,
      current: 55,
      min: 40,
      max: 60,
    },
    {
      id: 'co2',
      icon: Wind,
      name: 'CO₂',
      value: '1120',
      unit: 'ppm',
      status: 'warning' as const,
      current: 1120,
      min: 400,
      max: 1000,
    },
    {
      id: 'occupancy',
      icon: Users,
      name: 'Occupancy',
      value: '5 / 8',
      unit: '',
      status: 'normal' as const,
      current: 5,
      min: 0,
      max: 8,
    },
    {
      id: 'lighting',
      icon: Sun,
      name: 'Lighting',
      value: '320',
      unit: 'lux',
      status: 'normal' as const,
      current: 320,
      min: 200,
      max: 500,
    },
    {
      id: 'energy',
      icon: Zap,
      name: 'Energy',
      value: '2.4',
      unit: 'kWh',
      status: 'normal' as const,
      current: 2.4,
      min: 0,
      max: 5,
    },
  ];

  const historicalData = [
    { time: '00:00', value: 21.8 },
    { time: '02:00', value: 21.5 },
    { time: '04:00', value: 21.2 },
    { time: '06:00', value: 21.0 },
    { time: '08:00', value: 21.5 },
    { time: '10:00', value: 22.1 },
    { time: '12:00', value: 22.8 },
    { time: '14:00', value: 22.4 },
    { time: '16:00', value: 23.2 },
    { time: '18:00', value: 22.9 },
    { time: '20:00', value: 22.3 },
    { time: '22:00', value: 22.0 },
    { time: '24:00', value: 21.7 },
  ];

  const bookings = [
    { id: 1, user: 'Sarah Chen', time: '09:30 - 11:00', purpose: 'Product Review Meeting', avatar: 'SC' },
    { id: 2, user: 'Michael Roberts', time: '14:00 - 16:00', purpose: 'Client Presentation', avatar: 'MR' },
  ];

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
    <div className="p-8">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 mb-6">
        <button onClick={onBack} style={{ color: '#94A3B8', fontSize: '14px' }}>
          Dashboard
        </button>
        <ChevronRight className="w-4 h-4" style={{ color: '#94A3B8' }} />
        <button onClick={onBack} style={{ color: '#94A3B8', fontSize: '14px' }}>
          Floor 2
        </button>
        <ChevronRight className="w-4 h-4" style={{ color: '#94A3B8' }} />
        <span style={{ color: '#F8FAFC', fontSize: '14px' }}>Room 204</span>
      </div>

      {/* Room Header Card */}
      <div
        className="p-6 rounded-xl mb-6"
        style={{
          backgroundColor: '#1E293B',
          border: '1px solid #334155'
        }}
      >
        <div className="flex items-start justify-between mb-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 style={{ color: '#F8FAFC', fontSize: '28px', fontWeight: 600 }}>
                Conference Room 204
              </h1>
              <div
                className="px-3 py-1.5 rounded-full"
                style={{
                  backgroundColor: statusBgColors.normal,
                  color: statusColors.normal,
                  fontSize: '12px',
                  fontWeight: 600,
                }}
              >
                OCCUPIED
              </div>
            </div>
            <div className="flex items-center gap-6" style={{ color: '#94A3B8', fontSize: '14px' }}>
              <span>Floor 2</span>
              <span>•</span>
              <span>Zone: Meeting</span>
              <span>•</span>
              <span>Capacity: 8 people</span>
              <span>•</span>
              <span>Area: 32 m²</span>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              className="px-4 py-2 rounded-lg transition-colors flex items-center gap-2"
              style={{
                backgroundColor: 'transparent',
                border: '1px solid #3A86FF',
                color: '#3A86FF',
              }}
            >
              <Settings className="w-4 h-4" />
              Control HVAC
            </button>
            <button
              className="px-4 py-2 rounded-lg transition-colors flex items-center gap-2"
              style={{
                backgroundColor: '#3A86FF',
                color: '#F8FAFC',
              }}
            >
              <Calendar className="w-4 h-4" />
              Book Room
            </button>
          </div>
        </div>
      </div>

      {/* Sensor Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        {sensorData.map((sensor) => {
          const Icon = sensor.icon;
          const percentage = ((sensor.current - sensor.min) / (sensor.max - sensor.min)) * 100;

          return (
            <div
              key={sensor.id}
              className="p-5 rounded-xl"
              style={{
                backgroundColor: '#1E293B',
                border: '1px solid #334155'
              }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="p-2 rounded-lg"
                  style={{ backgroundColor: '#334155' }}
                >
                  <Icon className="w-4 h-4" style={{ color: '#94A3B8' }} />
                </div>
                <span style={{ color: '#94A3B8', fontSize: '14px' }}>{sensor.name}</span>
              </div>

              <div className="mb-4">
                <div className="flex items-baseline gap-2">
                  <span style={{ color: '#F8FAFC', fontSize: '32px', fontWeight: 600 }}>
                    {sensor.value}
                  </span>
                  {sensor.unit && (
                    <span style={{ color: '#94A3B8', fontSize: '14px' }}>{sensor.unit}</span>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <div
                  className="px-2 py-1 rounded inline-block"
                  style={{
                    backgroundColor: statusBgColors[sensor.status],
                    color: statusColors[sensor.status],
                    fontSize: '11px',
                    fontWeight: 600,
                  }}
                >
                  {sensor.status.toUpperCase()}
                </div>

                <div className="w-full h-1.5 rounded-full" style={{ backgroundColor: '#0F172A' }}>
                  <div
                    className="h-full rounded-full transition-all"
                    style={{
                      width: `${Math.min(percentage, 100)}%`,
                      backgroundColor: sensor.status === 'warning' ? statusColors.warning : statusColors.normal,
                    }}
                  />
                </div>
                <div className="flex justify-between" style={{ color: '#94A3B8', fontSize: '11px' }}>
                  <span>{sensor.min}{sensor.unit}</span>
                  <span>{sensor.max}{sensor.unit}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Historical Data Chart */}
      <div
        className="p-6 rounded-xl mb-6"
        style={{
          backgroundColor: '#1E293B',
          border: '1px solid #334155'
        }}
      >
        <div className="flex items-center justify-between mb-6">
          <h3 style={{ color: '#F8FAFC', fontSize: '18px' }}>Sensor History</h3>
          <div className="flex items-center gap-4">
            <select
              value={selectedSensor}
              onChange={(e) => setSelectedSensor(e.target.value)}
              className="px-4 py-2 rounded-lg outline-none"
              style={{
                backgroundColor: '#0F172A',
                color: '#F8FAFC',
                border: '1px solid #334155',
              }}
            >
              <option value="temperature">Temperature</option>
              <option value="humidity">Humidity</option>
              <option value="co2">CO₂</option>
              <option value="occupancy">Occupancy</option>
            </select>
          </div>
        </div>

        <div className="mb-4" style={{ height: '300px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={historicalData}>
              <defs>
                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3A86FF" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#3A86FF" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis
                dataKey="time"
                stroke="#94A3B8"
                style={{ fontSize: '12px' }}
              />
              <YAxis
                stroke="#94A3B8"
                style={{ fontSize: '12px' }}
                domain={[20, 24]}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0F172A',
                  border: '1px solid #334155',
                  borderRadius: '8px',
                  color: '#F8FAFC',
                }}
                labelStyle={{ color: '#94A3B8' }}
              />
              <Area
                type="monotone"
                dataKey="value"
                stroke="#3A86FF"
                strokeWidth={2}
                fill="url(#colorValue)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="flex justify-center gap-2">
          {['6H', '24H', '7D', '30D'].map((range) => (
            <button
              key={range}
              onClick={() => setSelectedTimeRange(range)}
              className="px-4 py-2 rounded-lg transition-colors"
              style={{
                backgroundColor: selectedTimeRange === range ? '#3A86FF' : '#0F172A',
                color: selectedTimeRange === range ? '#F8FAFC' : '#94A3B8',
                border: selectedTimeRange === range ? 'none' : '1px solid #334155',
              }}
            >
              {range}
            </button>
          ))}
        </div>
      </div>

      {/* Booking Status Section */}
      <div
        className="p-6 rounded-xl"
        style={{
          backgroundColor: '#1E293B',
          border: '1px solid #334155'
        }}
      >
        <h3 className="mb-6" style={{ color: '#F8FAFC', fontSize: '18px' }}>Today's Bookings</h3>

        {/* Timeline Bar */}
        <div className="mb-6">
          <div className="flex h-12 rounded-lg overflow-hidden" style={{ border: '1px solid #334155' }}>
            <div
              className="flex items-center justify-center"
              style={{
                width: '15%',
                backgroundColor: '#0F172A',
                borderRight: '1px solid #334155',
              }}
            >
              <span style={{ color: '#94A3B8', fontSize: '12px' }}>08:00–09:30</span>
            </div>
            <div
              className="flex items-center justify-center"
              style={{
                width: '15%',
                backgroundColor: '#3A86FF',
                borderRight: '1px solid #334155',
              }}
            >
              <span style={{ color: '#F8FAFC', fontSize: '12px', fontWeight: 600 }}>BOOKED</span>
            </div>
            <div
              className="flex items-center justify-center"
              style={{
                width: '30%',
                backgroundColor: '#0F172A',
                borderRight: '1px solid #334155',
              }}
            >
              <span style={{ color: '#94A3B8', fontSize: '12px' }}>11:00–14:00</span>
            </div>
            <div
              className="flex items-center justify-center"
              style={{
                width: '20%',
                backgroundColor: '#3A86FF',
                borderRight: '1px solid #334155',
              }}
            >
              <span style={{ color: '#F8FAFC', fontSize: '12px', fontWeight: 600 }}>BOOKED</span>
            </div>
            <div
              className="flex items-center justify-center"
              style={{
                width: '20%',
                backgroundColor: '#0F172A',
              }}
            >
              <span style={{ color: '#94A3B8', fontSize: '12px' }}>16:00–18:00</span>
            </div>
          </div>
        </div>

        {/* Booking List */}
        <div className="space-y-3">
          {bookings.map((booking) => (
            <div
              key={booking.id}
              className="p-4 rounded-lg flex items-center gap-4"
              style={{ backgroundColor: '#0F172A' }}
            >
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: '#3A86FF', color: '#F8FAFC', fontWeight: 600 }}
              >
                {booking.avatar}
              </div>
              <div className="flex-1">
                <p style={{ color: '#F8FAFC', marginBottom: '4px' }}>{booking.user}</p>
                <p style={{ color: '#94A3B8', fontSize: '14px' }}>{booking.purpose}</p>
              </div>
              <div style={{ color: '#94A3B8', fontSize: '14px' }}>{booking.time}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
