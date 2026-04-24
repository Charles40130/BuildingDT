FROM maven:3.9.6-eclipse-temurin-17-alpine AS builder

WORKDIR /usr/src/app
COPY pom.xml .
RUN mvn dependency:go-offline

COPY src ./src
COPY keystore.jceks .
RUN mvn package -DskipTests

FROM eclipse-temurin:17-jre-alpine

WORKDIR /usr/app
COPY --from=builder /usr/src/app/target/building-digital-twin-1.0.0-SNAPSHOT-fat.jar ./app.jar
COPY --from=builder /usr/src/app/keystore.jceks .

# Run the fat jar
ENTRYPOINT ["java", "-jar", "app.jar"]
