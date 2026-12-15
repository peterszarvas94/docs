#!/usr/bin/env bash
set -euo pipefail

if [[ $# != 1 || -z $1 ]]; then
  echo 'Usage: npm run new -- ../my-docs' >&2
  exit 1
fi

mkdir -- "$1"
dest=$(cd -- "$1" && pwd)
cp -R starter/{src,public,*.go,go.mod,Makefile,Dockerfile*,astro.config.mjs,tsconfig.json,package.json} "$dest/"
cp .gitignore "$dest/"
echo '!vendor/*.tgz' >> "$dest/.gitignore"
mkdir "$dest/vendor"
archive=$(npm pack -w preset --silent --pack-destination "$dest/vendor")
cd "$dest"
npm install --save-exact "./vendor/$archive"
echo "Created $dest. Run make docs there to start."
