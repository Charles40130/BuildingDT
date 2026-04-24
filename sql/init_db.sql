-- ============================================================
-- BuildingDigitalTwin — Database Schema
-- ============================================================

SET client_encoding = 'UTF8';

-- ============================================================
-- TABLES
-- ============================================================

CREATE TABLE public.buildings (
    id   SERIAL PRIMARY KEY,
    name VARCHAR(200) NOT NULL,
    address TEXT
);

CREATE TABLE public.rooms (
    id          SERIAL PRIMARY KEY,
    building_id INTEGER NOT NULL REFERENCES public.buildings(id) ON DELETE CASCADE,
    name        VARCHAR(200) NOT NULL,
    floor       INTEGER NOT NULL DEFAULT 1,
    zone        VARCHAR(100),
    capacity    INTEGER DEFAULT 10,
    area        NUMERIC(6,2),
    status      VARCHAR(50) DEFAULT 'available'
);

CREATE TABLE public.sensors (
    id            SERIAL PRIMARY KEY,
    room_id       INTEGER NOT NULL REFERENCES public.rooms(id) ON DELETE CASCADE,
    name          VARCHAR(200) NOT NULL,
    type          VARCHAR(50) NOT NULL,   -- temperature | humidity | co2 | occupancy | energy | lighting
    unit          VARCHAR(20) NOT NULL,
    threshold_min NUMERIC,
    threshold_max NUMERIC,
    status        VARCHAR(50) DEFAULT 'active',
    last_value    NUMERIC,
    last_update   TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE public.sensor_readings (
    id        SERIAL PRIMARY KEY,
    sensor_id INTEGER NOT NULL REFERENCES public.sensors(id) ON DELETE CASCADE,
    value     NUMERIC(10,4) NOT NULL,
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE public.alerts (
    id         SERIAL PRIMARY KEY,
    sensor_id  INTEGER NOT NULL REFERENCES public.sensors(id) ON DELETE CASCADE,
    reading_id INTEGER REFERENCES public.sensor_readings(id),
    type       VARCHAR(50) NOT NULL,   -- warning | critical
    message    TEXT NOT NULL,
    resolved   BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE public.users (
    id         SERIAL PRIMARY KEY,
    pseudo     VARCHAR(100) UNIQUE NOT NULL,
    email      VARCHAR(255) UNIQUE NOT NULL,
    password   VARCHAR(255) NOT NULL,   -- BCrypt hashed
    role       VARCHAR(50) DEFAULT 'manager',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================================
-- INDEXES for performance
-- ============================================================

CREATE INDEX idx_sensor_readings_sensor_id ON public.sensor_readings(sensor_id);
CREATE INDEX idx_sensor_readings_timestamp ON public.sensor_readings(timestamp DESC);
CREATE INDEX idx_alerts_sensor_id          ON public.alerts(sensor_id);
CREATE INDEX idx_alerts_resolved           ON public.alerts(resolved);
CREATE INDEX idx_sensors_room_id           ON public.sensors(room_id);

-- ============================================================
-- DEMO DATA
-- ============================================================

-- Building
INSERT INTO public.buildings (id, name, address) VALUES
(1, 'CyTech Campus Building A', '1 Rue des Cerclades, 95000 Cergy');

-- Rooms
INSERT INTO public.rooms (id, building_id, name, floor, zone, capacity, area, status) VALUES
(1,  1, 'Conference Room 204',  2, 'Meeting',  8,  32.0, 'occupied'),
(2,  1, 'Meeting Room 301',     3, 'Meeting',  4,  18.5, 'available'),
(3,  1, 'Open Space Floor 2',   2, 'Office',   30, 120.0,'occupied');

-- Sensors (6 per important room)
INSERT INTO public.sensors (id, room_id, name, type, unit, threshold_min, threshold_max, status, last_value) VALUES
-- Room 204
(1,  1, 'Temperature Sensor 204',  'temperature', '°C',   18.0, 26.0,  'active',  22.4),
(2,  1, 'Humidity Sensor 204',     'humidity',    '%',    30.0, 70.0,  'active',  55.0),
(3,  1, 'CO2 Sensor 204',          'co2',         'ppm',  400,  1000,  'active',  1120.0),
(4,  1, 'Occupancy Sensor 204',    'occupancy',   'ppl',  0,    8,     'active',  5.0),
(5,  1, 'Lighting Sensor 204',     'lighting',    'lux',  200,  500,   'active',  320.0),
(6,  1, 'Energy Meter 204',        'energy',      'kWh',  0,    5,     'active',  2.4),
-- Room 301
(7,  2, 'Temperature Sensor 301',  'temperature', '°C',   18.0, 26.0,  'active',  21.0),
(8,  2, 'Humidity Sensor 301',     'humidity',    '%',    30.0, 70.0,  'active',  48.0),
(9,  2, 'CO2 Sensor 301',          'co2',         'ppm',  400,  1000,  'active',  650.0),
(10, 2, 'Occupancy Sensor 301',    'occupancy',   'ppl',  0,    4,     'active',  0.0),
-- Open space
(11, 3, 'Temperature Sensor OS',   'temperature', '°C',   18.0, 26.0,  'active',  23.8),
(12, 3, 'Energy Meter OS',         'energy',      'kWh',  0,    50,    'active',  34.2);

-- Historical readings (last 12h for sensor 1 - temperature 204)
INSERT INTO public.sensor_readings (sensor_id, value, timestamp) VALUES
(1, 21.8, NOW() - INTERVAL '12 hours'),
(1, 21.5, NOW() - INTERVAL '10 hours'),
(1, 21.2, NOW() - INTERVAL '8 hours'),
(1, 21.0, NOW() - INTERVAL '6 hours'),
(1, 21.5, NOW() - INTERVAL '4 hours'),
(1, 22.1, NOW() - INTERVAL '2 hours'),
(1, 22.8, NOW() - INTERVAL '1 hour'),
(1, 22.4, NOW()),
-- CO2 sensor 204 (warning threshold exceeded)
(3, 850,  NOW() - INTERVAL '3 hours'),
(3, 920,  NOW() - INTERVAL '2 hours'),
(3, 1050, NOW() - INTERVAL '1 hour'),
(3, 1120, NOW()),
-- Occupancy 301
(10, 0,   NOW() - INTERVAL '2 hours'),
(10, 0,   NOW());

-- Alerts
INSERT INTO public.alerts (sensor_id, reading_id, type, message, resolved) VALUES
(3,  12, 'critical', 'CO2 level 1120 ppm exceeds max threshold (1000 ppm) in Conference Room 204', false),
(6,  NULL, 'warning', 'Energy consumption elevated in Conference Room 204', false);

-- Default admin user (password = "admin123" bcrypt hashed)
INSERT INTO public.users (pseudo, email, password, role) VALUES
('admin', 'admin@buildingdt.com', '$2a$12$cugJ4JNxHjL.GE0ONZlkVerXRlKGc3jtVNlo9qQrck1Kahgnz6Fj2', 'admin'),
('manager', 'manager@buildingdt.com', '$2a$12$LC/9EhIC9z/5IF8y/SjFVuDWqeQbkkafhRtytNJ9VWIvx6lCgHDfq', 'manager');

-- Reset sequences
SELECT setval('public.buildings_id_seq',   1, true);
SELECT setval('public.rooms_id_seq',       3, true);
SELECT setval('public.sensors_id_seq',     12, true);
SELECT setval('public.sensor_readings_id_seq', 14, true);
SELECT setval('public.alerts_id_seq',      2, true);
SELECT setval('public.users_id_seq',       2, true);
