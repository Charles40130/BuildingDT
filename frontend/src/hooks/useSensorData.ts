import { useState, useEffect, useCallback } from 'react';
import { API_BASE, WS_URL } from '../config';

export interface Sensor {
  id: number;
  room_id: number;
  name: string;
  type: string;
  unit: string;
  threshold_min: number | null;
  threshold_max: number | null;
  status: string;
  last_value: number;
  last_update: string;
}

export function useSensorData() {
  const [sensors, setSensors] = useState<Sensor[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch initial data
  const fetchSensors = useCallback(async () => {
    try {
      const response = await fetch(`${API_BASE}/sensors`);
      if (!response.ok) throw new Error('Failed to fetch sensors');
      const data = await response.json();
      setSensors(data);
      setLoading(false);
    } catch (err: any) {
      setError(err.message);
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSensors();

    // Setup WebSocket
    let ws: WebSocket;
    let reconnectTimer: ReturnType<typeof setTimeout>;

    const connect = () => {
      ws = new WebSocket(WS_URL);

      ws.onopen = () => {
        console.log('Connected to WS');
      };

      ws.onmessage = (event) => {
        try {
          const payload = JSON.parse(event.data);
          if (payload.event === 'sensor_reading') {
            setSensors((prevSensors) =>
              prevSensors.map((sensor) => {
                if (sensor.id === payload.sensor_id) {
                  return {
                    ...sensor,
                    last_value: payload.value,
                    last_update: payload.timestamp,
                  };
                }
                return sensor;
              })
            );
          }
        } catch (e) {
          console.error('Error parsing WS message', e);
        }
      };

      ws.onclose = () => {
        console.log('WS disconnected, reconnecting...');
        reconnectTimer = setTimeout(connect, 3000);
      };
    };

    connect();

    return () => {
      clearTimeout(reconnectTimer);
      if (ws) ws.close();
    };
  }, [fetchSensors]);

  return { sensors, loading, error };
}
