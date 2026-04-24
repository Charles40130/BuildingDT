#!/bin/bash

# ============================================================
# start-app.sh - Start script for BuildingDigitalTwin
# ============================================================

echo "🚀 Starting the application services..."

# Start containers in background
# The restart policy is already defined as 'always' in docker-compose.yaml
docker-compose up -d

echo "--------------------------------------------------------"
echo "✅ Services started successfully!"
echo "🌐 Access the application at: http://localhost:5173"
echo "📊 Backend API available at: http://localhost:8888"
echo "--------------------------------------------------------"
