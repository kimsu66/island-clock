#!/bin/sh
# 배포 전에 실행: src/app.src.js(최신 문법) → app.js(iOS 9 Safari도 이해하는 ES5)
# 그리고 새 버전 번호를 app.js / version.json / index.html에 똑같이 넣음 (앱의 업데이트 알림용)
# 필요: npm i @babel/core @babel/cli @babel/preset-env
set -e
cd "$(dirname "$0")"
V=$(date +%Y%m%d%H%M)
npx babel src/app.src.js --config-file ./babel.config.json -o app.js
sed -i "s/__APP_VERSION__/$V/" app.js
printf '{"v":"%s"}\n' "$V" > version.json
sed -i -E "s#app\.js\?v=[0-9a-z]+\"#app.js?v=$V\"#" index.html
echo "version $V"
