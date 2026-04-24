package com.buildingtwin;

import com.buildingtwin.query.QueryAlerts;
import com.buildingtwin.query.QueryRooms;
import com.buildingtwin.query.QuerySensors;
import com.buildingtwin.set.AuthHandler;
import com.buildingtwin.set.SetSensor;
import com.buildingtwin.set.SetSensorReading;
import com.buildingtwin.ws.SensorWebSocketHandler;
import io.vertx.core.AbstractVerticle;
import io.vertx.core.Promise;
import io.vertx.core.http.HttpMethod;
import io.vertx.core.http.ServerWebSocket;
import io.vertx.ext.auth.jwt.JWTAuth;
import io.vertx.ext.web.Router;
import io.vertx.ext.web.handler.BodyHandler;
import io.vertx.ext.web.handler.CorsHandler;

public class MainVerticle extends AbstractVerticle {

    private DatabaseService databaseService;
    private SensorWebSocketHandler wsHandler;

    @Override
    public void start(Promise<Void> startPromise) throws Exception {
        databaseService = new DatabaseService(vertx);
        wsHandler = new SensorWebSocketHandler();

        JWTAuth jwtAuth = JwtAuthProvider.createJwtAuth(vertx);

        Router router = Router.router(vertx);

        // Body handler (must be before routes)
        router.route().handler(BodyHandler.create());

        // CORS
        router.route().handler(CorsHandler.create()
                .addOrigin("*")
                .allowedMethod(HttpMethod.GET)
                .allowedMethod(HttpMethod.POST)
                .allowedMethod(HttpMethod.PUT)
                .allowedMethod(HttpMethod.DELETE)
                .allowedMethod(HttpMethod.OPTIONS)
                .allowedHeader("Content-Type")
                .allowedHeader("Authorization")
                .allowedHeader("X-API-Key"));

        // ── Handlers ──────────────────────────────────────────────────────────
        QuerySensors querySensors   = new QuerySensors(databaseService);
        QueryRooms   queryRooms     = new QueryRooms(databaseService);
        QueryAlerts  queryAlerts    = new QueryAlerts(databaseService);
        SetSensorReading setSensorReading = new SetSensorReading(databaseService, wsHandler);
        SetSensor    setSensor      = new SetSensor(databaseService);
        AuthHandler  authHandler    = new AuthHandler(databaseService, jwtAuth);

        // ── Public routes (no auth) ───────────────────────────────────────────
        router.post("/login").handler(authHandler::handleLogin);
        router.post("/signup").handler(authHandler::handleSignup);

        // Sensor ingestion — authenticated by API key (for IoT devices)
        router.post("/sensor/reading").handler(setSensorReading::handleReading);

        // ── REST API (public for prototype — add JWT handler in production) ───
        router.get("/sensors").handler(querySensors::getAllSensors);
        router.get("/sensor/:id").handler(querySensors::getSensor);
        router.get("/sensor/:id/history").handler(querySensors::getSensorHistory);
        router.post("/sensor").handler(setSensor::createSensor);

        router.get("/rooms").handler(queryRooms::getAllRooms);
        router.get("/room/:id").handler(queryRooms::getRoom);
        router.get("/room/:id/sensors").handler(queryRooms::getRoomSensors);

        router.get("/alerts").handler(queryAlerts::getAlerts);
        router.post("/alert/:id/resolve").handler(queryAlerts::resolveAlert);

        // ── HTTP + WebSocket server ───────────────────────────────────────────
        vertx.createHttpServer()
                .requestHandler(router)
                .webSocketHandler((ServerWebSocket ws) -> {
                    if ("/ws".equals(ws.path())) {
                        wsHandler.handleConnection(ws);
                    } else {
                        ws.reject();
                    }
                })
                .listen(8888)
                .onSuccess(server -> {
                    System.out.println("✅ BuildingDigitalTwin backend started on port " + server.actualPort());
                    startPromise.complete();
                })
                .onFailure(err -> {
                    err.printStackTrace();
                    startPromise.fail(err);
                });
    }
}
