package com.buildingtwin.ws;

import io.vertx.core.http.ServerWebSocket;
import io.vertx.core.json.JsonObject;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;

/**
 * Manages all active WebSocket connections.
 * When a sensor reading arrives, broadcast() pushes the update
 * to every connected frontend client in real time.
 */
public class SensorWebSocketHandler {

    // Thread-safe set of active connections
    private final Set<ServerWebSocket> clients = ConcurrentHashMap.newKeySet();

    /**
     * Called when a new WebSocket client connects on /ws
     */
    public void handleConnection(ServerWebSocket ws) {
        clients.add(ws);
        System.out.println("🔌 WebSocket client connected. Total: " + clients.size());

        // Send a welcome message with current client count
        ws.writeTextMessage(new JsonObject()
                .put("event", "connected")
                .put("message", "BuildingDigitalTwin live feed connected")
                .encode());

        // Remove from set on disconnect
        ws.closeHandler(v -> {
            clients.remove(ws);
            System.out.println("❌ WebSocket client disconnected. Total: " + clients.size());
        });

        ws.exceptionHandler(err -> {
            clients.remove(ws);
            System.err.println("WebSocket error: " + err.getMessage());
        });
    }

    /**
     * Broadcast a reading event to all connected clients.
     * Called by SetSensorReading after a successful DB insert.
     *
     * @param sensorId  the sensor that sent the value
     * @param value     the new reading value
     * @param unit      the unit (°C, %, ppm, …)
     * @param hasAlert  true if the value breached a threshold
     * @param alertType "warning" | "critical" | null
     * @param roomId    the room the sensor belongs to
     */
    public void broadcast(int sensorId, double value, String unit,
                          boolean hasAlert, String alertType, int roomId) {
        if (clients.isEmpty()) return;

        JsonObject payload = new JsonObject()
                .put("event",      "sensor_reading")
                .put("sensor_id",  sensorId)
                .put("room_id",    roomId)
                .put("value",      value)
                .put("unit",       unit)
                .put("has_alert",  hasAlert)
                .put("alert_type", alertType)
                .put("timestamp",  java.time.Instant.now().toString());

        String message = payload.encode();

        // Remove dead connections while broadcasting
        clients.removeIf(ws -> {
            try {
                ws.writeTextMessage(message);
                return false;
            } catch (Exception e) {
                return true; // remove this broken connection
            }
        });
    }
}
