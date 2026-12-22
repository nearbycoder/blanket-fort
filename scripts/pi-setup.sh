#!/usr/bin/env bash
# Sets up a whole-house fort on a 64-bit Raspberry Pi (or any Debian-like computer with systemd).
#   sudo bash scripts/pi-setup.sh
# Run it again to update. It needs the internet once, then never again.
set -euo pipefail
[ "$(id -u)" = 0 ] || { echo "Run this with sudo."; exit 1; }
here="$(cd "$(dirname "$0")/.." && pwd)"
home=/opt/blanket-fort
node_version=v26.15.1

case "$(uname -m)" in
  aarch64) arch=arm64 ;;
  x86_64) arch=x64 ;;
  *) echo "The fort needs a 64-bit system. This one is $(uname -m)."; exit 1 ;;
esac

apt-get update -q
apt-get install -y -q avahi-daemon curl xz-utils

# Node, straight from nodejs.org and checked against its published checksum
if ! "$home/node/bin/node" -e 'process.exit(process.version === process.argv[1] ? 0 : 1)' "$node_version" 2>/dev/null; then
  work="$(mktemp -d)"
  trap 'rm -rf "$work"' EXIT
  file="node-$node_version-linux-$arch.tar.xz"
  curl -fsSL -o "$work/$file" "https://nodejs.org/dist/$node_version/$file"
  curl -fsSL "https://nodejs.org/dist/$node_version/SHASUMS256.txt" | grep " $file\$" > "$work/sum"
  (cd "$work" && sha256sum -c sum)
  mkdir -p "$home/node"
  tar -xJf "$work/$file" -C "$home/node" --strip-components=1
fi

id fort >/dev/null 2>&1 || useradd --system --home-dir /var/lib/blanket-fort --shell /usr/sbin/nologin fort
mkdir -p "$home/fort"
cp -r "$here/server" "$here/web" "$here/package.json" "$here/LICENSE" "$home/fort/"

cat > /etc/systemd/system/blanket-fort.service <<UNIT
[Unit]
Description=Blanket Fort
After=network.target

[Service]
User=fort
StateDirectory=blanket-fort
Environment=FORT_DATA=/var/lib/blanket-fort FORT_PORT=80 FORT_CONTENT_PORT=4301 FORT_SHELVES=/media NODE_ENV=production
ExecStart=$home/node/bin/node $home/fort/server/index.mjs
AmbientCapabilities=CAP_NET_BIND_SERVICE
NoNewPrivileges=yes
ProtectSystem=strict
ProtectHome=yes
PrivateTmp=yes
Restart=always
RestartSec=3

[Install]
WantedBy=multi-user.target
UNIT

if [ "$(hostname)" != fort ]; then
  hostnamectl set-hostname fort
  sed -i 's/^127\.0\.1\.1.*/127.0.1.1\tfort/' /etc/hosts
fi
systemctl daemon-reload
systemctl enable --now avahi-daemon blanket-fort
systemctl restart avahi-daemon blanket-fort
echo
echo "The fort is up. On any device at home, open http://fort.local"
echo "Family photos, books and games go in /var/lib/blanket-fort/shelf"
