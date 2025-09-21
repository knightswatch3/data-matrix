#!/bin/bash

echo "🔄 Auto-reload script started!"
echo "📁 Watching for changes in app/, config/, tests/"
echo "🌐 App running at: http://localhost:4200"
echo ""

# Function to trigger rebuild
trigger_rebuild() {
    echo "📝 File change detected: $1"
    echo "🔄 Triggering rebuild..."
    podman exec matrix-app touch /workspace/app/templates/dashboard.hbs
    echo "✅ Rebuild complete! Check your browser."
    echo ""
}

# Watch for file changes
fswatch -o app/ config/ tests/ | while read f; do
    trigger_rebuild "$f"
done

