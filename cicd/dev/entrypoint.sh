#!/bin/sh
set -e

# Copy config.js from ConfigMap mount if available (overrides default)
if [ -f "/deployment/config/config.js" ]; then
  cp /deployment/config/config.js /usr/share/nginx/html/config.js
fi

exec nginx -g "daemon off;"
