#!/bin/sh
# The chapter check: plays a chapter by real input and writes down everything shown. See CHAPTER_CHECK.md.
#   sh tools/check/run.sh c01
# Needs node with playwright. Serves the built game on port 8771 while it runs.
set -e
cd "$(dirname "$0")/../.."
python3 build.py >/dev/null
python3 -m http.server 8771 >/dev/null 2>&1 & SRV=$!
trap 'kill $SRV 2>/dev/null' EXIT
cd tools/check; mkdir -p cam; sleep 1
ch=${1:-c01}
if [ "$ch" = c01 ]; then
  node c01_prologue.js skip > c01_prologue_skip.out 2>&1 &
  node c01_prologue.js > c01_prologue.out 2>&1 &
  node c01_play.js > c01_play.out 2>&1; node c01_play.js phone c01_phone > c01_phone.out 2>&1 &
  for w in a b c d; do node c01_ways.js $w > c01_ways_$w.out 2>&1; done
  wait
  tail -n 3 c01_*.out
  echo "Transcripts: tools/check/ch1.log, c01_phone.log, pro1.log. Pictures: tools/check/cam/"
fi
