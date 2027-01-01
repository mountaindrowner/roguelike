#!/bin/sh
# build, and say at once if the joined script would not even start
cd "$(dirname "$0")/.." && python3 build.py && cat src/*.js > /tmp/cott_all.js && node --check /tmp/cott_all.js 2>&1 | grep -v "^$" | head -8
