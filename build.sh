#!/bin/sh
# src/app.src.js(최신 문법) → app.js(iOS 9 Safari도 이해하는 ES5)
# 필요: npm i @babel/core @babel/cli @babel/preset-env
set -e
cd "$(dirname "$0")"
npx babel src/app.src.js --config-file ./babel.config.json -o app.js
