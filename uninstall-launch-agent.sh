#!/bin/sh
set -eu

PLIST="$HOME/Library/LaunchAgents/com.company-mail.web.plist"

launchctl bootout "gui/$(id -u)" "$PLIST" 2>/dev/null || true
rm -f "$PLIST"

echo "LaunchAgent 已卸载"
