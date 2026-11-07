#!/bin/sh
cd "$(dirname "$0")"
{ cat src/head.html; echo '<script>'; cat src/data.js; cat src/app.js; echo '</script>'; } > index.html
