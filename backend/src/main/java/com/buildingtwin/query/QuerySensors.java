package com.buildingtwin.query;

import com.buildingtwin.DatabaseService;
import io.vertx.core.json.JsonArray;
import io.vertx.core.json.JsonObject;
import io.vertx.ext.web.RoutingContext;
import io.vertx.sqlclient.Row;
import io.vertx.sqlclient.RowSet;
import io.vertx.sqlclient.Tuple;

import java.time.format.DateTimeFormatter;

public class QuerySensors {

    private final DatabaseService db;
    private static final DateTimeFormatter ISO_FORMAT = DateTimeFormatter.ISO_LOCAL_DATE_TIME;

    public QuerySensors(DatabaseService db) {
        this.db = db;
    }

    public void getAllSensors(RoutingContext ctx) {
        db.pool.query("SELECT * FROM sensors ORDER BY id ASC")
                .execute()
                .onSuccess(rows -> {
                    ctx.response()
                            .putHeader("Content-Type", "application/json")
                            .end(rowsToJsonArray(rows).encode());
                })
                .onFailure(err -> ctx.response().setStatusCode(500).end(new JsonObject().put("error", err.getMessage()).encode()));
    }

    public void getSensor(RoutingContext ctx) {
        String idParam = ctx.pathParam("id");
        if (idParam == null) {
            ctx.response().setStatusCode(400).end(); return;
        }

        db.pool.preparedQuery("SELECT * FROM sensors WHERE id = $1")
                .execute(Tuple.of(Integer.parseInt(idParam)))
                .onSuccess(rows -> {
                    if (rows.size() == 0) {
                        ctx.response().setStatusCode(404).end();
                        return;
                    }
                    ctx.response()
                            .putHeader("Content-Type", "application/json")
                            .end(rowToJson(rows.iterator().next()).encode());
                })
                .onFailure(err -> { err.printStackTrace(); ctx.response().setStatusCode(500).end(err.getMessage()); });
    }

    public void getSensorHistory(RoutingContext ctx) {
        String idParam = ctx.pathParam("id");
        String range = ctx.queryParam("range").isEmpty() ? "24H" : ctx.queryParam("range").get(0);
        
        if (idParam == null) {
            ctx.response().setStatusCode(400).end(); return;
        }

        String interval = switch (range) {
            case "6H"  -> "6 hours";
            case "7D"  -> "7 days";
            case "30D" -> "30 days";
            default    -> "24 hours"; // 24H
        };

        db.pool.preparedQuery("SELECT * FROM sensor_readings WHERE sensor_id = $1 AND timestamp >= NOW() - INTERVAL '" + interval + "' ORDER BY timestamp ASC")
                .execute(Tuple.of(Integer.parseInt(idParam)))
                .onSuccess(rows -> {
                    ctx.response()
                            .putHeader("Content-Type", "application/json")
                            .end(rowsToJsonArray(rows).encode());
                })
                .onFailure(err -> { err.printStackTrace(); ctx.response().setStatusCode(500).end(err.getMessage()); });
    }

    private JsonObject rowToJson(Row row) {
        JsonObject json = new JsonObject();
        for (int i = 0; i < row.size(); i++) {
            String colName = row.getColumnName(i);
            Object val = row.getValue(i);
            if (val instanceof java.time.LocalDateTime ldt) {
                json.put(colName, ldt.format(ISO_FORMAT));
            } else {
                json.put(colName, val);
            }
        }
        return json;
    }

    private JsonArray rowsToJsonArray(RowSet<Row> rows) {
        JsonArray arr = new JsonArray();
        for (Row row : rows) {
            arr.add(rowToJson(row));
        }
        return arr;
    }
}
