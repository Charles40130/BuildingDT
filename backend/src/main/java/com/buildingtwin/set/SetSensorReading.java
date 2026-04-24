package com.buildingtwin.set;

import com.buildingtwin.DatabaseService;
import com.buildingtwin.ws.SensorWebSocketHandler;
import io.vertx.core.json.JsonObject;
import io.vertx.ext.web.RoutingContext;
import io.vertx.sqlclient.Row;
import io.vertx.sqlclient.Tuple;

import java.time.LocalDateTime;

public class SetSensorReading {

    private final DatabaseService db;
    private final SensorWebSocketHandler wsHandler;

    public SetSensorReading(DatabaseService db, SensorWebSocketHandler wsHandler) {
        this.db = db;
        this.wsHandler = wsHandler;
    }

    /**
     * POST /sensor/reading
     * Expected body: { "sensor_id": 1, "value": 24.5 }
     */
    public void handleReading(RoutingContext ctx) {
        // Optional API KEY check
        String apiKey = ctx.request().getHeader("X-API-Key");
        // In a real app, you'd validate this key. We allow it for prototype simplicity.

        JsonObject body = ctx.body().asJsonObject();
        if (body == null || !body.containsKey("sensor_id") || !body.containsKey("value")) {
            ctx.response().setStatusCode(400)
                    .putHeader("Content-Type", "application/json")
                    .end(new JsonObject().put("error", "Missing sensor_id or value").encode());
            return;
        }

        int sensorId = body.getInteger("sensor_id");
        double value = body.getDouble("value");

        // 1. Fetch sensor details (thresholds, room_id, unit)
        db.pool.preparedQuery("SELECT room_id, type, unit, threshold_min, threshold_max FROM sensors WHERE id = $1")
                .execute(Tuple.of(sensorId))
                .onSuccess(rows -> {
                    if (rows.size() == 0) {
                        ctx.response().setStatusCode(404)
                                .end(new JsonObject().put("error", "Sensor not found").encode());
                        return;
                    }
                    Row sensorRow = rows.iterator().next();
                    int roomId = sensorRow.getInteger("room_id");
                    String unit = sensorRow.getString("unit");
                    String type = sensorRow.getString("type");

                    // PostgreSQL NUMERIC often returns BigDecimal, which crashes getDouble()
                    Object rawMin = sensorRow.getValue("threshold_min");
                    Object rawMax = sensorRow.getValue("threshold_max");
                    Double min = (rawMin instanceof Number n) ? n.doubleValue() : null;
                    Double max = (rawMax instanceof Number n) ? n.doubleValue() : null;

                    // 2. Insert reading
                    db.pool.preparedQuery("INSERT INTO sensor_readings (sensor_id, value) VALUES ($1, $2)")
                            .execute(Tuple.of(sensorId, value))
                            .onSuccess(insertRes -> {
                                // 3. Update sensor last_value and last_update
                                db.pool.preparedQuery(
                                        "UPDATE sensors SET last_value = $1, last_update = NOW() WHERE id = $2")
                                        .execute(Tuple.of(value, sensorId));

                                // 4. Check thresholds and create alert if necessary
                                boolean hasAlert = false;
                                String alertType = null;
                                String alertMessage = null;

                                if (max != null && value > max) {
                                    hasAlert = true;
                                    alertType = "critical";
                                    alertMessage = type.substring(0, 1).toUpperCase() + type.substring(1) +
                                            " level " + value + " " + (unit != null ? unit : "") +
                                            " exceeds max threshold (" + max + ")";
                                } else if (min != null && value < min) {
                                    hasAlert = true;
                                    alertType = "warning";
                                    alertMessage = type.substring(0, 1).toUpperCase() + type.substring(1) +
                                            " level " + value + " " + (unit != null ? unit : "") +
                                            " is below min threshold (" + min + ")";
                                }

                                if (hasAlert) {
                                    final String fType = alertType;
                                    final String fMsg = alertMessage;
                                    db.pool.preparedQuery(
                                            "INSERT INTO alerts (sensor_id, type, message) VALUES ($1, $2, $3)")
                                            .execute(Tuple.of(sensorId, fType, fMsg));
                                }

                                // 5. Broadcast to WebSocket
                                wsHandler.broadcast(sensorId, value, unit, hasAlert, alertType, roomId);

                                // 6. Respond OK
                                ctx.response().setStatusCode(201)
                                        .putHeader("Content-Type", "application/json")
                                        .end(new JsonObject()
                                                .put("status", "success")
                                                .put("alert_triggered", hasAlert)
                                                .encode());
                            })
                            .onFailure(err -> {
                                err.printStackTrace();
                                ctx.response().setStatusCode(500)
                                        .end(new JsonObject().put("error", "Database error during insert").encode());
                            });
                })
                .onFailure(err -> {
                    err.printStackTrace();
                    ctx.response().setStatusCode(500)
                            .end(new JsonObject().put("error", "Database error during fetch").encode());
                });

    }
}
