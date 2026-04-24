#!/bin/bash

# ============================================================
# stop-app.sh - Stop script for BuildingDigitalTwin
# ============================================================

echo "🛑 Stopping the application services..."

# We use 'stop' instead of 'down' to keep the container state intact
# This ensures that even if configs change, the persistent state in volumes 
# and the container existence are preserved.
docker-compose stop

echo "✅ Services stopped. Use ./start-app.sh to resume."
