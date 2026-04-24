package com.buildingtwin;

import io.vertx.core.Vertx;
import io.vertx.core.json.JsonObject;
import io.vertx.ext.auth.jwt.JWTAuth;
import io.vertx.ext.auth.jwt.JWTAuthOptions;
import io.vertx.ext.auth.KeyStoreOptions;

public class JwtAuthProvider {

    private static final String KEYSTORE_PATH = "keystore.jceks";
    private static final String KEYSTORE_PASSWORD = "secret";

    public static JWTAuth createJwtAuth(Vertx vertx) {
        JWTAuthOptions config = new JWTAuthOptions()
                .setKeyStore(new KeyStoreOptions()
                        .setType("jceks")
                        .setPath(KEYSTORE_PATH)
                        .setPassword(KEYSTORE_PASSWORD));
        return JWTAuth.create(vertx, config);
    }
}
