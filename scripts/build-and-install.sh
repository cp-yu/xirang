#!/usr/bin/env bash
set -euo pipefail

PACKAGE_NAME=$(node -p "require('./package.json').name")
VERSION=$(node -p "require('./package.json').version")
TARBALL="${PACKAGE_NAME}-${VERSION}.tgz"

cleanup() {
  rm -f "${TARBALL}"
}
trap cleanup EXIT

echo "🔨 Building Xirang v${VERSION}..."
echo

pnpm run build

echo
echo "📦 Creating package tarball..."
pnpm pack --out "${TARBALL}"

echo
echo "🌍 Installing globally..."
npm install -g "./${TARBALL}"

echo
echo "🔍 Verifying installation..."
xirang --version

echo
echo "✅ Build and install completed!"
echo "   Version: ${VERSION}"
echo "   Package: ${PACKAGE_NAME}"
