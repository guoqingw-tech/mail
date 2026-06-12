#!/bin/sh
set -eu

cd "$(dirname "$0")"
mkdir -p logs

HOST="${HOST:-::}"
PORT="${PORT:-5173}"
DISPLAY_HOST="$HOST"
if [ "$DISPLAY_HOST" = "::" ]; then
  DISPLAY_HOST="localhost"
fi

NODE_BIN="${NODE_BIN:-}"
if [ -z "$NODE_BIN" ]; then
  for candidate in \
    "$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node" \
    "/Applications/Codex.app/Contents/Resources/node" \
    "/opt/homebrew/bin/node" \
    "/usr/local/bin/node" \
    "/usr/bin/node"
  do
    if [ -x "$candidate" ]; then
      NODE_BIN="$candidate"
      break
    fi
  done
fi

if [ -z "$NODE_BIN" ]; then
  echo "找不到 Node.js，请先安装 Node.js 或设置 NODE_BIN=/path/to/node"
  exit 1
fi

if [ -f server.pid ] && kill -0 "$(cat server.pid)" 2>/dev/null; then
  echo "公司云邮已经在运行: http://$DISPLAY_HOST:$PORT"
  exit 0
fi

HOST="$HOST" PORT="$PORT" nohup "$NODE_BIN" server.js > logs/server.log 2>&1 &
echo $! > server.pid

sleep 1
if kill -0 "$(cat server.pid)" 2>/dev/null; then
  echo "公司云邮已启动: http://$DISPLAY_HOST:$PORT"
  echo "日志: $(pwd)/logs/server.log"
else
  echo "启动失败，请查看 logs/server.log"
  exit 1
fi
