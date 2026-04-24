package com.buildingtwin;

import io.vertx.core.Vertx;
import io.vertx.jdbcclient.JDBCConnectOptions;
import io.vertx.jdbcclient.JDBCPool;
import io.vertx.sqlclient.PoolOptions;

public class DatabaseService {

    public final JDBCPool pool;

    public DatabaseService(Vertx vertx) {
        String host     = env("DB_HOST",     "localhost");
        String port     = env("DB_PORT",     "5432");
        String name     = env("DB_NAME",     "buildingtwin");
        String user     = env("DB_USER",     "postgres");
        String password = env("DB_PASSWORD", "admin");

        String url = "jdbc:postgresql://" + host + ":" + port + "/" + name
                + "?useUnicode=true&characterEncoding=UTF-8";

        pool = JDBCPool.pool(vertx,
                new JDBCConnectOptions()
                        .setJdbcUrl(url)
                        .setUser(user)
                        .setPassword(password),
                new PoolOptions()
                        .setMaxSize(16)
        );
        System.out.println("✅ Database pool connected → " + url);
    }

    private String env(String key, String defaultValue) {
        String v = System.getenv(key);
        return (v != null && !v.isBlank()) ? v : defaultValue;
    }
}
