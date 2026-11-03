#!/bin/sh
cd "$(dirname "$0")/.." || exit 1
(cd ../../packages/core && bun run storybook:build >/dev/null) || exit 1
rm -rf static/storybook
cp -R ../../packages/core/dist/storybook static/storybook
