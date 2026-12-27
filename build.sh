#!/bin/sh
# Build do site para o Cloudflare Pages.
# Copia apenas os arquivos públicos do portfólio para public/ e remove
# symlinks e arquivos acima de 24 MiB (limite de 25 MiB do Pages).
set -e

rm -rf public
mkdir -p public

cp index.html public/
cp *.html public/ 2>/dev/null || true
rm -f public/temp.html
cp -r assets certificados projetos public/ 2>/dev/null || true

find public -type l -delete
find public -type f -size +24M -print -delete

echo "Build concluido: $(find public -type f | wc -l) arquivos em public/"
