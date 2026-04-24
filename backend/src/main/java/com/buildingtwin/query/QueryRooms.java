package com.buildingtwin.query;

import com.buildingtwin.DatabaseService;
import io.vertx.core.json.JsonArray;
import io.vertx.core.json.JsonObject;
import io.vertx.ext.web.RoutingContext;
import io.vertx.sqlclient.Row;
import io.vertx.sqlclient.RowSet;
import io.vertx.sqlclient.Tuple;

public class QueryRooms {

    private final DatabaseService db;

    public QueryRooms(DatabaseService db) {
        this.db = db;
    }

    public void getAllRooms(RoutingContext ctx) {
        db.pool.query("SELECT * FROM rooms ORDER BY id ASC")
                .execute()
                .onSuccess(rows -> ctx.response().putHeader("Content-Type", "application/json").end(rowsToJsonArray(rows).encode()))
                .onFailure(err -> ctx.response().setStatusCode(500).end());
    }

    public void getRoom(RoutingContext ctx) {
        String idParam = ctx.pathParam("id");
        if (idParam == null) {
            ctx.response().setStatusCode(400).end(); return;
        }

        db.pool.preparedQuery("SELECT * FROM rooms WHERE id = $1")
                .execute(Tuple.of(Integer.parseInt(idParam)))
                .onSuccess(rows -> {
                    if (rows.size() == 0) { ctx.response().setStatusCode(404).end(); return; }
                    ctx.response().putHeader("Content-Type", "application/json").end(rowToJson(rows.iterator().next()).encode());
                })
                .onFailure(err -> ctx.response().setStatusCode(500).end());
    }

    public void getRoomSensors(RoutingContext ctx) {
        String idParam = ctx.pathParam("id");
        if (idParam == null) {
            ctx.response().setStatusCode(400).end(); return;
        }

        db.pool.preparedQuery("SELECT * FROM sensors WHERE room_id = $1 ORDER BY id ASC")
                .execute(Tuple.of(Integer.parseInt(idParam)))
                .onSuccess(rows -> ctx.response().putHeader("Content-Type", "application/json").end(rowsToJsonArray(rows).encode()))
                .onFailure(err -> ctx.response().setStatusCode(500).end());
    }

    private JsonObject rowToJson(Row row) {
        JsonObject json = new JsonObject();
        for (int i = 0; i < row.size(); i++) {
            json.put(row.getColumnName(i), row.getValue(i));
        }
        return json;
    }

    private JsonArray rowsToJsonArray(RowSet<Row> rows) {
        JsonArray arr = new JsonArray();
        for (Row row : rows) { arr.add(rowToJson(row)); }
        return arr;
    }
}
