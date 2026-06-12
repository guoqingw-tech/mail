#!/bin/sh
set -eu

cd "$(dirname "$0")"

if [ -f server.pid ] && kill -0 "$(cat server.pid)" 2>/dev/null; then
  kill "$(cat server.pid)"
  rm -f server.pid
  echo "公司云邮服务已停止"
else
  rm -f server.pid
  echo "没有正在运行的公司云邮服务"
fi
