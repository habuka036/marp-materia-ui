#!/bin/sh
# Local helper for environments without a system Chrome/libs (e.g. unprivileged ARM Linux).
# Not needed on a normal machine with Chrome installed.
R="$(cd "$(dirname "$0")/.." && pwd)/.browsers"
export CHROME_PATH="$(ls $R/chromium_headless_shell-*/*/chrome-headless-shell)"
export LD_LIBRARY_PATH="$R/sysroot/usr/lib/aarch64-linux-gnu:$R/sysroot/lib/aarch64-linux-gnu"
export FONTCONFIG_FILE="$R/sysroot/fonts.conf"
exec "$@"
