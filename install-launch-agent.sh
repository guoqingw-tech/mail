#!/bin/sh
set -eu

cd "$(dirname "$0")"
mkdir -p logs "$HOME/Library/LaunchAgents"

PLIST="$HOME/Library/LaunchAgents/com.company-mail.web.plist"
WORKDIR="$(pwd)"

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

cat > "$PLIST" <<EOF_PLIST
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>Label</key>
  <string>com.company-mail.web</string>
  <key>ProgramArguments</key>
  <array>
    <string>$NODE_BIN</string>
    <string>$WORKDIR/server.js</string>
  </array>
  <key>WorkingDirectory</key>
  <string>$WORKDIR</string>
  <key>EnvironmentVariables</key>
  <dict>
    <key>HOST</key>
    <string>::</string>
    <key>PORT</key>
    <string>5173</string>
  </dict>
  <key>RunAtLoad</key>
  <true/>
  <key>KeepAlive</key>
  <true/>
  <key>StandardOutPath</key>
  <string>$WORKDIR/logs/launchd.out.log</string>
  <key>StandardErrorPath</key>
  <string>$WORKDIR/logs/launchd.err.log</string>
</dict>
</plist>
EOF_PLIST

launchctl bootout "gui/$(id -u)" "$PLIST" 2>/dev/null || true
launchctl bootstrap "gui/$(id -u)" "$PLIST"
launchctl enable "gui/$(id -u)/com.company-mail.web"
launchctl kickstart -k "gui/$(id -u)/com.company-mail.web"

echo "LaunchAgent 已安装: $PLIST"
echo "访问: http://localhost:5173"
