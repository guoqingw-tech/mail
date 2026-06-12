#!/bin/sh
cd "$(dirname "$0")"
sh ./start-background.sh
echo ""
echo "浏览器打开: http://127.0.0.1:5173"
echo "按任意键关闭这个窗口，服务会继续在后台运行。"
read -r _
