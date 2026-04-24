#!/bin/bash

# ============================================================
# prepare-app.sh - Preparation script for BuildingDigitalTwin
# ============================================================

echo "🏗️  Preparing the application environment..."

# 1. Build the Docker images
echo "Building backend and frontend images..."
docker-compose build

# 2. Ensure networks and volumes are created
# (docker-compose handles this automatically, but we can be explicit)
echo "Ensuring networks and volumes are initialized..."
docker network create twin_net 2>/dev/null || true
docker volume create buildingtwin_data 2>/dev/null || true

echo "✅ Preparation complete. You can now run ./start-app.sh"
