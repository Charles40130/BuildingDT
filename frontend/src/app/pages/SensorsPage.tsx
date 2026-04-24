import { useState, useEffect } from 'react';
import { Plus, Activity, Search, X } from 'lucide-react';
import { useSensorData } from '../../hooks/useSensorData';
import { API_BASE } from '../../config';

export function SensorsPage() {
  const { sensors, loading } = useSensorData();
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    room_id: '',
    type: 'temperature',
    unit: '°C',
    threshold_min: '',
    threshold_max: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const filteredSensors = sensors.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch(`${API_BASE}/sensor`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          room_id: parseInt(formData.room_id),
          type: formData.type,
          unit: formData.unit,
          threshold_min: formData.threshold_min ? parseFloat(formData.threshold_min) : null,
          threshold_max: formData.threshold_max ? parseFloat(formData.threshold_max) : null,
        })
      });

      if (response.ok) {
        setIsAddModalOpen(false);
        // Reset form
        setFormData({
          name: '',
          room_id: '',
          type: 'temperature',
          unit: '°C',
          threshold_min: '',
          threshold_max: ''
        });
        // In a real app we'd refetch sensors here, but for now we rely on a page refresh 
        // or we could export fetchSensors from useSensorData.
        window.location.reload(); 
      } else {
        const err = await response.json();
        alert(`Error adding sensor: ${err.error || 'Unknown error'}`);
      }
    } catch (error) {
      console.error('Failed to add sensor', error);
      alert('Failed to connect to the server.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 style={{ color: '#F8FAFC', fontSize: '28px', marginBottom: '8px' }}>
            Sensors Management
          </h1>
          <p style={{ color: '#94A3B8' }}>
            View and manage all IoT sensors in the facility
          </p>
        </div>
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
          style={{ backgroundColor: '#3A86FF', color: '#F8FAFC' }}
        >
          <Plus className="w-5 h-5" />
          Add Sensor
        </button>
      </div>

      {/* Search Bar */}
      <div className="mb-6 flex">
        <div 
          className="flex items-center px-4 py-2 rounded-lg w-full max-w-md"
          style={{ backgroundColor: '#1E293B', border: '1px solid #334155' }}
        >
          <Search className="w-5 h-5 mr-3" style={{ color: '#94A3B8' }} />
          <input
            type="text"
            placeholder="Search sensors by name or type..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-transparent outline-none"
            style={{ color: '#F8FAFC' }}
          />
        </div>
      </div>

      {/* Sensors List */}
      <div 
        className="rounded-xl overflow-hidden"
        style={{ backgroundColor: '#1E293B', border: '1px solid #334155' }}
      >
        <table className="w-full text-left border-collapse">
          <thead>
            <tr style={{ borderBottom: '1px solid #334155', color: '#94A3B8', fontSize: '14px' }}>
              <th className="p-4 font-medium">Name</th>
              <th className="p-4 font-medium">Type</th>
              <th className="p-4 font-medium">Room ID</th>
              <th className="p-4 font-medium">Current Value</th>
              <th className="p-4 font-medium">Status</th>
              <th className="p-4 font-medium">Last Update</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={6} className="p-8 text-center" style={{ color: '#94A3B8' }}>
                  Loading sensors...
                </td>
              </tr>
            ) : filteredSensors.length === 0 ? (
              <tr>
                <td colSpan={6} className="p-8 text-center" style={{ color: '#94A3B8' }}>
                  No sensors found.
                </td>
              </tr>
            ) : (
              filteredSensors.map((sensor) => (
                <tr key={sensor.id} style={{ borderBottom: '1px solid #334155', color: '#F8FAFC' }}>
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg" style={{ backgroundColor: '#0F172A' }}>
                        <Activity className="w-4 h-4" style={{ color: '#3A86FF' }} />
                      </div>
                      {sensor.name}
                    </div>
                  </td>
                  <td className="p-4 capitalize" style={{ color: '#94A3B8' }}>{sensor.type}</td>
                  <td className="p-4">Room {sensor.room_id}</td>
                  <td className="p-4 font-medium">
                    {sensor.last_value != null ? `${sensor.last_value} ${sensor.unit}` : '--'}
                  </td>
                  <td className="p-4">
                    <span 
                      className="px-2 py-1 rounded text-xs font-semibold"
                      style={{
                        backgroundColor: sensor.status === 'active' ? 'rgba(0, 201, 167, 0.1)' : 'rgba(148, 163, 184, 0.1)',
                        color: sensor.status === 'active' ? '#00C9A7' : '#94A3B8'
                      }}
                    >
                      {sensor.status.toUpperCase()}
                    </span>
                  </td>
                  <td className="p-4 text-sm" style={{ color: '#94A3B8' }}>
                    {new Date(sensor.last_update).toLocaleString()}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Add Sensor Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div 
            className="w-full max-w-lg rounded-xl shadow-2xl overflow-hidden"
            style={{ backgroundColor: '#1E293B', border: '1px solid #334155' }}
          >
            <div className="flex justify-between items-center p-6" style={{ borderBottom: '1px solid #334155' }}>
              <h2 style={{ color: '#F8FAFC', fontSize: '20px', fontWeight: 600 }}>Add New Sensor</h2>
              <button 
                onClick={() => setIsAddModalOpen(false)}
                className="p-1 rounded-lg hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" style={{ color: '#94A3B8' }} />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block mb-1 text-sm font-medium" style={{ color: '#94A3B8' }}>Sensor Name</label>
                <input 
                  required
                  type="text"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-2 rounded-lg outline-none"
                  style={{ backgroundColor: '#0F172A', color: '#F8FAFC', border: '1px solid #334155' }}
                  placeholder="e.g. Temperature Sensor 204"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block mb-1 text-sm font-medium" style={{ color: '#94A3B8' }}>Room ID</label>
                  <input 
                    required
                    type="number"
                    value={formData.room_id}
                    onChange={e => setFormData({...formData, room_id: e.target.value})}
                    className="w-full px-4 py-2 rounded-lg outline-none"
                    style={{ backgroundColor: '#0F172A', color: '#F8FAFC', border: '1px solid #334155' }}
                    placeholder="e.g. 1"
                  />
                </div>
                <div>
                  <label className="block mb-1 text-sm font-medium" style={{ color: '#94A3B8' }}>Type</label>
                  <select
                    value={formData.type}
                    onChange={e => setFormData({...formData, type: e.target.value})}
                    className="w-full px-4 py-2 rounded-lg outline-none appearance-none"
                    style={{ backgroundColor: '#0F172A', color: '#F8FAFC', border: '1px solid #334155' }}
                  >
                    <option value="temperature">Temperature</option>
                    <option value="humidity">Humidity</option>
                    <option value="co2">CO2</option>
                    <option value="occupancy">Occupancy</option>
                    <option value="energy">Energy</option>
                    <option value="lighting">Lighting</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block mb-1 text-sm font-medium" style={{ color: '#94A3B8' }}>Unit</label>
                  <input 
                    required
                    type="text"
                    value={formData.unit}
                    onChange={e => setFormData({...formData, unit: e.target.value})}
                    className="w-full px-4 py-2 rounded-lg outline-none"
                    style={{ backgroundColor: '#0F172A', color: '#F8FAFC', border: '1px solid #334155' }}
                    placeholder="e.g. °C"
                  />
                </div>
                <div>
                  <label className="block mb-1 text-sm font-medium" style={{ color: '#94A3B8' }}>Min Threshold</label>
                  <input 
                    type="number"
                    step="0.1"
                    value={formData.threshold_min}
                    onChange={e => setFormData({...formData, threshold_min: e.target.value})}
                    className="w-full px-4 py-2 rounded-lg outline-none"
                    style={{ backgroundColor: '#0F172A', color: '#F8FAFC', border: '1px solid #334155' }}
                    placeholder="Optional"
                  />
                </div>
                <div>
                  <label className="block mb-1 text-sm font-medium" style={{ color: '#94A3B8' }}>Max Threshold</label>
                  <input 
                    type="number"
                    step="0.1"
                    value={formData.threshold_max}
                    onChange={e => setFormData({...formData, threshold_max: e.target.value})}
                    className="w-full px-4 py-2 rounded-lg outline-none"
                    style={{ backgroundColor: '#0F172A', color: '#F8FAFC', border: '1px solid #334155' }}
                    placeholder="Optional"
                  />
                </div>
              </div>

              <div className="mt-6 flex justify-end gap-3 pt-4" style={{ borderTop: '1px solid #334155' }}>
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-lg font-medium transition-colors"
                  style={{ color: '#94A3B8', border: '1px solid #334155' }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-4 py-2 rounded-lg font-medium transition-colors"
                  style={{ backgroundColor: '#3A86FF', color: '#F8FAFC', opacity: isSubmitting ? 0.7 : 1 }}
                >
                  {isSubmitting ? 'Saving...' : 'Save Sensor'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
