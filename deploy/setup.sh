#!/usr/bin/env bash
set -euo pipefail

DOMAIN="elevensquareinfotech.com"
WEBROOT="/var/www/${DOMAIN}"
EMAIL="admin@${DOMAIN}"

export DEBIAN_FRONTEND=noninteractive

echo "==> apt update + install"
apt-get update -y
apt-get install -y nginx certbot python3-certbot-nginx ufw rsync

echo "==> ensure webroot exists"
mkdir -p "${WEBROOT}"
chown -R www-data:www-data "${WEBROOT}"

echo "==> write nginx site config"
cat > /etc/nginx/sites-available/${DOMAIN} <<EOF
server {
    listen 80;
    listen [::]:80;
    server_name ${DOMAIN} www.${DOMAIN};

    root ${WEBROOT};
    index index.html;

    location / {
        try_files \$uri \$uri/ /index.html;
    }

    location /assets/ {
        expires 1y;
        add_header Cache-Control "public, immutable";
        try_files \$uri =404;
    }

    location = /index.html {
        add_header Cache-Control "no-cache, no-store, must-revalidate";
    }

    gzip on;
    gzip_types text/plain text/css application/javascript application/json image/svg+xml;
    gzip_min_length 1024;
}
EOF

ln -sf /etc/nginx/sites-available/${DOMAIN} /etc/nginx/sites-enabled/${DOMAIN}
rm -f /etc/nginx/sites-enabled/default

echo "==> nginx test + reload"
nginx -t
systemctl enable nginx
systemctl reload nginx || systemctl restart nginx

echo "==> firewall"
ufw allow OpenSSH || true
ufw allow 'Nginx Full' || true
yes | ufw enable || true

echo "==> attempt certbot (may fail if DNS not yet propagated)"
if getent hosts ${DOMAIN} | grep -q 72.60.99.225; then
  certbot --nginx -d ${DOMAIN} -d www.${DOMAIN} \
    --non-interactive --agree-tos -m ${EMAIL} --redirect || \
    echo "certbot failed - rerun manually after DNS propagates"
else
  echo "Skipping certbot: DNS for ${DOMAIN} does not resolve to this server yet."
  echo "After DNS propagates, run: certbot --nginx -d ${DOMAIN} -d www.${DOMAIN} --non-interactive --agree-tos -m ${EMAIL} --redirect"
fi

echo "==> done"
