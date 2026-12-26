#!/bin/bash
# Build docs locally and ship the static output to docs.botble.com (vps-2).
#
# Why not build on the server: vps-2 has ~3.6 GB RAM and also hosts license.botble.com;
# a VitePress build of 1500+ pages exhausts it and takes every site down (2026-10-07).
# Why releases + symlink swap: VitePress empties dist/ before building, so serving dist/
# directly made the whole site 404 for the full build, and forever if the build died.
#
# Layout on the server:
#   /home/nginx/domains/docs.botble.com/releases/<timestamp>/   static output, one per deploy
#   /home/nginx/domains/docs.botble.com/public -> releases/<timestamp>   (nginx root)
#
# Usage: bin/deploy.sh            build + upload + switch
#        bin/deploy.sh --no-build upload the existing docs/.vitepress/dist as is
#        bin/deploy.sh --rollback point public at the previous release
#
# SSH: the key ~/.ssh/botble_vps_m6_ed25519 when it exists, then the password in the macOS keychain
# item "botble-vps-ssh" (through sshpass), otherwise your key. All steps share one login: the server's firewall (CSF) counts every refused
# key as a failed login and bans the IP after a few, half way through a deploy (2026-12-22).

set -euo pipefail

# Server address lives outside git: bin/deploy.env (gitignored), see bin/deploy.env.example.
ENV_FILE="$(dirname "$0")/deploy.env"
[ -f "$ENV_FILE" ] || { echo "Missing $ENV_FILE (copy bin/deploy.env.example and fill it in)" >&2; exit 1; }
# shellcheck disable=SC1090
. "$ENV_FILE"
: "${DEPLOY_HOST:?DEPLOY_HOST not set in bin/deploy.env}" "${DEPLOY_PORT:?DEPLOY_PORT not set in bin/deploy.env}"
HOST="$DEPLOY_HOST"
PORT="$DEPLOY_PORT"
SITE="/home/nginx/domains/docs.botble.com"
KEEP=3
DIST="docs/.vitepress/dist"

cd "$(dirname "$0")/.."

if [ "$#" -gt 1 ]; then
  echo "Usage: bin/deploy.sh [--no-build|--rollback]" >&2
  exit 2
fi
case "${1:-}" in
  ""|--no-build|--rollback) ;;
  *) echo "Usage: bin/deploy.sh [--no-build|--rollback]" >&2; exit 2 ;;
esac

SSH_DIR=$(mktemp -d /tmp/docs-deploy.XXXXXX)
SSH_OPTS=(-p "$PORT" -o ConnectTimeout=15 -o LogLevel=ERROR -o StrictHostKeyChecking=accept-new
  -o ServerAliveInterval=30 -o ControlMaster=auto -o "ControlPath=$SSH_DIR/s" -o ControlPersist=900)
close_ssh() {
  ssh -o "ControlPath=$SSH_DIR/s" -O exit "$HOST" 2>/dev/null || true
  rm -rf "$SSH_DIR"
}
trap close_ssh EXIT
KEY="$HOME/.ssh/botble_vps_m6_ed25519"
if [ -f "$KEY" ]; then
  # Load a key with a passphrase from the keychain; never prompt.
  ssh-add -T "$KEY.pub" >/dev/null 2>&1 || SSH_ASKPASS=/usr/bin/false SSH_ASKPASS_REQUIRE=force \
    /usr/bin/ssh-add -q --apple-use-keychain "$KEY" </dev/null >/dev/null 2>&1 \
    || { echo "Cannot load $KEY: run /usr/bin/ssh-add --apple-use-keychain $KEY" >&2; exit 1; }
  SSH=(ssh "${SSH_OPTS[@]}" -i "$KEY" -o IdentitiesOnly=yes -o PreferredAuthentications=publickey -o BatchMode=yes)
elif command -v sshpass >/dev/null && SSHPASS=$(security find-generic-password -s botble-vps-ssh -w 2>/dev/null); then
  export SSHPASS
  SSH=(sshpass -e ssh "${SSH_OPTS[@]}" -o PreferredAuthentications=password -o PubkeyAuthentication=no -o NumberOfPasswordPrompts=1)
else
  SSH=(ssh "${SSH_OPTS[@]}" -o BatchMode=yes)
fi
remote() { "${SSH[@]}" "$HOST" "$@"; }

if [ "${1:-}" = "--rollback" ]; then
  remote "set -e; cd $SITE
    cur=\$(readlink public); prev=\$(ls -1d releases/*/ | sed 's#/\$##' | grep -vx \"\$cur\" | tail -1)
    [ -n \"\$prev\" ] || { echo 'no previous release'; exit 1; }
    ln -sfn \"\$prev\" public.tmp && mv -Tf public.tmp public && echo \"public -> \$prev\""
  exit 0
fi

if [ "${1:-}" != "--no-build" ]; then
  # Deploy exactly what is on origin/develop, nothing uncommitted.
  git fetch -q origin develop
  if [ -n "$(git status --porcelain --untracked-files=normal)" ] || [ "$(git rev-parse HEAD)" != "$(git rev-parse origin/develop)" ]; then
    echo "Working tree must be clean and at origin/develop (git pull / commit first)." >&2
    exit 1
  fi
  npm run docs:build
fi

[ -f "$DIST/index.html" ] && [ -f "$DIST/ecommerce-saas/index.html" ] || { echo "Build output looks incomplete, aborting." >&2; exit 1; }

REL="releases/$(date +%Y%m%d-%H%M%S)"
echo "==> Uploading to $SITE/$REL"
# Seed the new release as hardlinks to the live one, so unchanged files cost nothing and rsync
# only has to write what changed. This used to be rsync's --link-dest, but macOS ships openrsync,
# which lists the flag and does not implement it: three docs releases sat on the server as three
# full copies, 2.1 GB where they should have been about 0.8 GB, with zero multiply-linked files.
remote "set -e; cd $SITE; mkdir -p releases
  prev=\$(readlink public 2>/dev/null || true)
  if [ -n \"\$prev\" ] && [ -d \"\$prev\" ]; then cp -al \"\$prev\" \"$REL\"; else mkdir -p \"$REL\"; fi"

RSYNC_SSH="${SSH[*]}"
# No --chown: openrsync lacks it. Ownership is fixed remotely below.
rsync -az --delete -e "$RSYNC_SSH" "$DIST/" "$HOST:$SITE/$REL/"

echo "==> Switching public -> $REL"
remote "set -e; cd $SITE
  test -f $REL/index.html
  chown -R nginx:nginx $REL && chmod -R g+rX $REL
  ln -sfn $REL public.tmp && chown -h root:nginx public.tmp && mv -Tf public.tmp public
  ls -1d releases/*/ | sed 's#/\$##' | head -n -$KEEP | grep -vx \"\$(readlink public)\" | xargs -r rm -rf"

for path in / /cms/ /ecommerce-saas/ /logo.png; do
  url="https://docs.botble.com$path"
  code=$(curl -sS --connect-timeout 5 --max-time 20 -o /dev/null -w '%{http_code}' -A 'Mozilla/5.0 (Macintosh) Chrome/130.0' "$url" || true)
  echo "==> Live check $url -> HTTP $code"
  if [ "$code" != "200" ]; then
    echo "Live check failed. The new release is active; inspect it or run bin/deploy.sh --rollback." >&2
    exit 1
  fi
done
