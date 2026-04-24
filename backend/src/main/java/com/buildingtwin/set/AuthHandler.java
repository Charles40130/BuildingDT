package com.buildingtwin.set;

import at.favre.lib.crypto.bcrypt.BCrypt;
import com.buildingtwin.DatabaseService;
import io.vertx.core.json.JsonObject;
import io.vertx.ext.auth.JWTOptions;
import io.vertx.ext.auth.jwt.JWTAuth;
import io.vertx.ext.web.RoutingContext;
import io.vertx.sqlclient.Row;
import io.vertx.sqlclient.Tuple;

public class AuthHandler {

    private final DatabaseService db;
    private final JWTAuth jwtAuth;

    public AuthHandler(DatabaseService db, JWTAuth jwtAuth) {
        this.db = db;
        this.jwtAuth = jwtAuth;
    }

    public void handleLogin(RoutingContext ctx) {
        JsonObject body = ctx.body().asJsonObject();
        if (body == null || !body.containsKey("email") || !body.containsKey("password")) {
            ctx.response().setStatusCode(400).end("Missing credentials");
            return;
        }

        String email = body.getString("email");
        String password = body.getString("password");

        db.pool.preparedQuery("SELECT id, pseudo, role, password FROM users WHERE email = $1")
                .execute(Tuple.of(email))
                .onSuccess(rows -> {
                    if (rows.size() == 0) {
                        ctx.response().setStatusCode(401).end(new JsonObject().put("error","Invalid credentials").encode());
                        return;
                    }
                    Row user = rows.iterator().next();
                    String hash = user.getString("password");

                    BCrypt.Result result = BCrypt.verifyer().verify(password.toCharArray(), hash);
                    if (result.verified) {
                        String token = jwtAuth.generateToken(
                                new JsonObject().put("id", user.getInteger("id"))
                                                .put("pseudo", user.getString("pseudo"))
                                                .put("role", user.getString("role")),
                                new JWTOptions().setExpiresInMinutes(1440) // 24h
                        );
                        ctx.response().putHeader("Content-Type", "application/json")
                                .end(new JsonObject()
                                        .put("token", token)
                                        .put("pseudo", user.getString("pseudo"))
                                        .put("role", user.getString("role"))
                                        .encode());
                    } else {
                        ctx.response().setStatusCode(401).end(new JsonObject().put("error","Invalid credentials").encode());
                    }
                })
                .onFailure(err -> ctx.response().setStatusCode(500).end());
    }

    public void handleSignup(RoutingContext ctx) {
        JsonObject body = ctx.body().asJsonObject();
        String pseudo = body.getString("pseudo");
        String email = body.getString("email");
        String password = body.getString("password");

        if (pseudo == null || email == null || password == null) {
            ctx.response().setStatusCode(400).end(); return;
        }

        String hash = BCrypt.withDefaults().hashToString(12, password.toCharArray());

        db.pool.preparedQuery("INSERT INTO users (pseudo, email, password) VALUES ($1, $2, $3) RETURNING id")
                .execute(Tuple.of(pseudo, email, hash))
                .onSuccess(rows -> ctx.response().setStatusCode(201).end(new JsonObject().put("status","created").encode()))
                .onFailure(err -> ctx.response().setStatusCode(409).end(new JsonObject().put("error","Email or pseudo already used").encode()));
    }
}
