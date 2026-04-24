package com.buildingtwin.query;

import com.buildingtwin.DatabaseService;
import io.vertx.core.json.JsonArray;
import io.vertx.core.json.JsonObject;
import io.vertx.ext.web.RoutingContext;
import io.vertx.sqlclient.Row;
import io.vertx.sqlclient.RowSet;
import io.vertx.sqlclient.Tuple;
import java.time.format.DateTimeFormatter;

public class QueryAlerts {

    private final DatabaseService db;
    private static final DateTimeFormatter ISO_FORMAT = DateTimeFormatter.ISO_LOCAL_DATE_TIME;

    public QueryAlerts(DatabaseService db) {
        this.db = db;
    }

    public void getAlerts(RoutingContext ctx) {
        db.pool.query("SELECT a.*, s.name as sensor_name, s.unit, r.name as room_name, r.zone " +
                      "FROM alerts a " +
                      "JOIN sensors s ON a.sensor_id = s.id " +
                      "JOIN rooms r ON s.room_id = r.id " +
                      "ORDER BY a.created_at DESC")
                .execute()
                .onSuccess(rows -> ctx.response().putHeader("Content-Type", "application/json").end(rowsToJsonArray(rows).encode()))
                .onFailure(err -> ctx.response().setStatusCode(500).end());
    }

    public void resolveAlert(RoutingContext ctx) {
        String idParam = ctx.pathParam("id");
        if (idParam == null) {
            ctx.response().setStatusCode(400).end(); return;
        }
        db.pool.preparedQuery("UPDATE alerts SET resolved = true WHERE id = $1")
                .execute(Tuple.of(Integer.parseInt(idParam)))
                .onSuccess(rows -> ctx.response().setStatusCode(200).end(new JsonObject().put("status","success").encode()))
                .onFailure(err -> ctx.response().setStatusCode(500).end());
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
        for (Row row : rows) { arr.add(rowToJson(row)); }
        return arr;
    }
}
