#!/bin/bash
# Build all Docker images for O-RAN RIC Unified Dashboard
# Version: 2.0.0

set -e

echo "🚀 Building O-RAN RIC Unified Dashboard Images..."
echo ""

# Configuration
VERSION="2.0.0"
REGISTRY="${DOCKER_REGISTRY:-localhost:5000}"

# Build main-dashboard
echo "📦 Building main-dashboard..."
docker build -t oran-ric-ui/main-dashboard:${VERSION} \
  -t oran-ric-ui/main-dashboard:latest \
  packages/main-dashboard

echo "✅ main-dashboard built successfully"
echo ""

# Build beam-query-ui
echo "📦 Building beam-query-ui..."
docker build -t oran-ric-ui/beam-query-ui:${VERSION} \
  -t oran-ric-ui/beam-query-ui:latest \
  packages/beam-query-ui

echo "✅ beam-query-ui built successfully"
echo ""

# List images
echo "📋 Built images:"
docker images | grep oran-ric-ui

echo ""
echo "✨ All images built successfully!"
echo ""
echo "To push to registry:"
echo "  ./scripts/push-all.sh"
