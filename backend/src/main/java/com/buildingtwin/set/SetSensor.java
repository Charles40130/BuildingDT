package com.buildingtwin.set;

import com.buildingtwin.DatabaseService;
import io.vertx.core.json.JsonObject;
import io.vertx.ext.web.RoutingContext;
import io.vertx.sqlclient.Tuple;

public class SetSensor {
    private final DatabaseService db;

    public SetSensor(DatabaseService db) {
        this.db = db;
    }

    public void createSensor(RoutingContext ctx) {
        JsonObject body = ctx.body().asJsonObject();
        Integer roomId = body.getInteger("room_id");
        String name = body.getString("name");
        String type = body.getString("type");
        String unit = body.getString("unit");
        Double min = body.getDouble("threshold_min");
        Double max = body.getDouble("threshold_max");

        if (roomId == null || name == null || type == null || unit == null) {
            ctx.response().setStatusCode(400)
                    .putHeader("Content-Type", "application/json")
                    .end(new JsonObject().put("error", "Missing required fields").encode());
            return;
        }

        StringBuilder sql = new StringBuilder("INSERT INTO sensors (room_id, name, type, unit");
        StringBuilder vals = new StringBuilder("VALUES (" + roomId + ", '" + name.replace("'", "''") + "', '" + type.replace("'", "''") + "', '" + unit.replace("'", "''") + "'");

        if (min != null) {
            sql.append(", threshold_min");
            vals.append(", ").append(min);
        }
        if (max != null) {
            sql.append(", threshold_max");
            vals.append(", ").append(max);
        }

        sql.append(") ").append(vals).append(")");

        db.pool.query(sql.toString())
                .execute()
                .onSuccess(rows -> ctx.response().setStatusCode(201)
                        .putHeader("Content-Type", "application/json")
                        .end(new JsonObject().put("status", "success").encode()))
                .onFailure(err -> {
                    err.printStackTrace();
                    ctx.response().setStatusCode(500)
                            .putHeader("Content-Type", "application/json")
                            .end(new JsonObject().put("error", "Failed to create sensor").encode());
                });

    }
}
