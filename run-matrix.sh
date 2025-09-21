#!/bin/bash

echo "⚡ Starting MATRIX App with Podman"
echo "=================================="
echo ""

# Check if podman is running
if ! podman info >/dev/null 2>&1; then
    echo "❌ Podman is not running!"
    echo "Please start Podman Desktop first."
    exit 1
fi

echo "✅ Podman is running"
echo ""

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Not in the project directory!"
    echo "Please run this script from the ag-grid-app folder."
    exit 1
fi

echo "✅ In project directory"
echo ""

# Stop and remove existing container if it exists
echo "🧹 Cleaning up existing container..."
podman stop matrix-app 2>/dev/null
podman rm matrix-app 2>/dev/null

echo "📥 Downloading Node.js 20 Alpine image..."
podman pull node:20-alpine

echo "🚀 Starting MATRIX app..."
podman run -d -p 4200:4200 -p 49153:49153 -v $(pwd):/workspace --name matrix-app node:20-alpine sh -c "apk add --no-cache python3 make g++ git inotify-tools bash && cd /workspace && yarn install && yarn ember serve --host 0.0.0.0 --live-reload-port 49153 --live-reload-host 0.0.0.0"

echo ""
echo "⏳ Waiting for app to start..."
echo "   This may take a few minutes for the first run."
echo ""

# Wait a moment and check if container is running
sleep 5
if podman ps | grep -q "matrix-app"; then
    echo "✅ Container is running!"
    echo ""
    echo "📋 Next steps:"
    echo "1. Wait for installation to complete (check logs with: podman logs matrix-app)"
    echo "2. Open your browser to: http://localhost:4200"
    echo "3. You should see the MATRIX app with theme toggle"
    echo ""
    echo "🔍 Useful commands:"
    echo "   View logs:    podman logs matrix-app"
    echo "   Stop app:     podman stop matrix-app"
    echo "   Remove app:   podman rm matrix-app"
    echo "   View status:  podman ps"
    echo ""
    echo "🎉 MATRIX app is starting up!"
else
    echo "❌ Failed to start container. Check the logs:"
    podman logs matrix-app
fi
