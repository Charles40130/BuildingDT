#!/bin/bash

# ============================================================
# remove-app.sh - Cleanup script for BuildingDigitalTwin
# ============================================================

echo "🧹 Removing all traces of the application..."

# 1. Stop and remove containers, networks, and volumes
echo "Removing containers, networks, and persistent volumes..."
docker-compose down -v

# 2. Remove built images
echo "Removing application images..."
docker rmi buildingtwin-frontend buildingtwin-backend 2>/dev/null || true

# 3. Clean up any orphaned resources if they exist
docker network rm twin_net 2>/dev/null || true
docker volume rm buildingtwin_data 2>/dev/null || true

echo "✨ Cleanup complete. All resources have been removed."
