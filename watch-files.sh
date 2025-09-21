#/bin/sh
while inotifywait -e modify,create,delete /workspace/app/ /workspace/config/ /workspace/tests/ 2>/dev/null; do
  echo "File change detected, triggering rebuild..."
  touch /workspace/tmp/trigger-rebuild
done
