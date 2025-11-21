#!/bin/bash
# Run O-RAN RIC Unified Dashboard in development mode
# Version: 2.0.0

set -e

echo "🚀 Starting O-RAN RIC Unified Dashboard (Development Mode)..."
echo ""

# Check Python
if ! command -v python3 &> /dev/null; then
    echo "❌ Python 3 not found. Please install Python 3.11+"
    exit 1
fi

# Function to cleanup on exit
cleanup() {
    echo ""
    echo "🛑 Stopping services..."
    kill $MAIN_PID $BEAM_PID 2>/dev/null
    exit 0
}

trap cleanup INT TERM

# Start main-dashboard
echo "📦 Starting main-dashboard..."
cd packages/main-dashboard
pip install -q -r requirements.txt
python3 api_server.py &
MAIN_PID=$!
cd ../..

# Wait a bit
sleep 2

# Start beam-query-ui
echo "📦 Starting beam-query-ui..."
cd packages/beam-query-ui
pip install -q -r requirements.txt
python3 server.py 8888 &
BEAM_PID=$!
cd ../..

# Wait for services
echo ""
echo "⏳ Waiting for services to start..."
sleep 3

echo ""
echo "✨ Services started!"
echo ""
echo "📊 Access services:"
echo "  Main Dashboard:  http://localhost:5000"
echo "  Beam Query UI:   http://localhost:8888"
echo ""
echo "Press Ctrl+C to stop all services"
echo ""

# Wait for interrupt
wait
