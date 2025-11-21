#!/bin/bash
# Deploy O-RAN RIC Unified Dashboard locally using docker-compose
# Version: 2.0.0

set -e

echo "🚀 Deploying O-RAN RIC Unified Dashboard locally..."
echo ""

# Check docker-compose
if ! command -v docker-compose &> /dev/null; then
    echo "❌ docker-compose not found. Please install docker-compose."
    exit 1
fi

# Build and start
echo "📦 Building and starting services..."
docker-compose -f deploy/docker-compose.yml up -d --build

echo ""
echo "⏳ Waiting for services to be ready..."
sleep 5

# Health checks
echo ""
echo "🏥 Checking service health..."

if curl -s http://localhost:5000/health > /dev/null; then
    echo "✅ main-dashboard is healthy"
else
    echo "⚠️  main-dashboard is not responding"
fi

if curl -s http://localhost:8888/ > /dev/null; then
    echo "✅ beam-query-ui is healthy"
else
    echo "⚠️  beam-query-ui is not responding"
fi

echo ""
echo "✨ Deployment complete!"
echo ""
echo "📊 Access services:"
echo "  Main Dashboard:  http://localhost:5000"
echo "  Beam Query UI:   http://localhost:8888"
echo ""
echo "📋 View logs:"
echo "  docker-compose -f deploy/docker-compose.yml logs -f"
echo ""
echo "🛑 Stop services:"
echo "  docker-compose -f deploy/docker-compose.yml down"
