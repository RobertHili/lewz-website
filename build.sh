#!/bin/sh
# Builds the public site into dist/. Used by Cloudflare Pages (and Netlify).
# Only the public site files are copied, so project files stay private.
# Adding a new page or asset? Add it to the copy list below.
set -e
rm -rf dist
mkdir -p "dist/Temporary Screenshots"
cp index.html forward-for-men.html beyond-borders.html site-switch.css \
   google7cc3ed4f843741a6.html google27d36534a4649578.html \
   bb-background.jpg mssp-logo.png bb-logo.png bb-favicon.png bb-apple-touch-icon.png \
   spmc-logo.png wyd-logo.png bb-share.jpg bb-intro.mp4 bb-intro-poster.jpg bb-donate-qr.jpg \
   robots.txt sitemap.xml favicon.png "Lewz Forward for men icon.jpg" dist/
cp "Temporary Screenshots/Background design full size.png" \
   "Temporary Screenshots/Lewz Logo no Background.jpg" \
   "Temporary Screenshots/Nifs Strips Link.png" \
   "Temporary Screenshots/Richmond Foundation Logo.jpg" \
   "Temporary Screenshots/qr-code.jpg" "dist/Temporary Screenshots/"
echo "Built dist/ with $(find dist -type f | wc -l) files"
