#!/bin/bash
# اسکریپت برای توقف Node.js server

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PID_FILE="$SCRIPT_DIR/node.pid"

if [ ! -f "$PID_FILE" ]; then
    echo "PID file not found. Server may not be running."
    exit 1
fi

PID=$(cat "$PID_FILE")

if ps -p "$PID" > /dev/null 2>&1; then
    kill "$PID"
    rm "$PID_FILE"
    echo "Node.js server stopped (PID: $PID)"
else
    echo "Process $PID not found. Removing PID file."
    rm "$PID_FILE"
fi






