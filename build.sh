#!/bin/sh
# Build do site para o Cloudflare Pages.
# Copia tudo para public/, exceto pastas internas, e remove arquivos
# acima de 24 MiB (o Cloudflare Pages aceita no mÃ¡ximo 25 MiB por arquivo).
set -e

rm -rf public
mkdir -p public

find . -mindepth 1 -maxdepth 1 \
  ! -name '.git' ! -name '.github' ! -name '.history' \
  ! -name 'pre-assets' ! -name 'public' ! -name 'build.sh' \
  ! -name '.gitlab-ci.yml' ! -name 'temp.html' \
  -exec cp -r {} public/ \;

find public -type f -size +24M -print -delete

echo "Build concluÃ­do: $(find public -type f | wc -l) arquivos em public/"
