#!/bin/bash
# اسکریپت برای شروع Node.js server در هاست اشتراکی

# پیدا کردن مسیر Node.js
NODE_PATH=""
POSSIBLE_PATHS=(
    "/usr/bin/node"
    "/usr/local/bin/node"
    "/opt/cpanel/ea-nodejs18/bin/node"
    "/opt/cpanel/ea-nodejs20/bin/node"
    "/opt/cpanel/ea-nodejs22/bin/node"
)

for path in "${POSSIBLE_PATHS[@]}"; do
    if [ -x "$path" ]; then
        NODE_PATH="$path"
        break
    fi
done

if [ -z "$NODE_PATH" ]; then
    NODE_PATH=$(which node 2>/dev/null)
fi

if [ -z "$NODE_PATH" ]; then
    echo "Error: Node.js not found"
    exit 1
fi

echo "Using Node.js: $NODE_PATH"

# مسیر فایل index.js
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
INDEX_JS="$SCRIPT_DIR/index.js"

if [ ! -f "$INDEX_JS" ]; then
    echo "Error: index.js not found at $INDEX_JS"
    exit 1
fi

# تغییر به دایرکتوری اسکریپت
cd "$SCRIPT_DIR"

# بارگذاری متغیرهای محیطی
if [ -f .env ]; then
    export $(cat .env | grep -v '^#' | xargs)
fi

# تنظیم NODE_ENV
export NODE_ENV=production

# شروع Node.js server
echo "Starting Node.js server..."
$NODE_PATH "$INDEX_JS" > node.log 2>&1 &

# ذخیره PID
echo $! > node.pid

echo "Node.js server started with PID: $(cat node.pid)"
echo "Logs are in: node.log"






