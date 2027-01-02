#!/bin/sh
# several whole-act runs side by side, one line each: sh bt_acts.sh "fighter alone 1" "ranger friends 0" ...   RUNS=1 PRESS=0.5. Each number is fights lost in one place, in story order
D=$(mktemp -d); for a in "$@"; do set -- $a; timeout 100 node bt_act.js $1 $2 $3 ${PRESS:-0.5} ${RUNS:-1} > "$D/$1_$2_$3" 2>&1 & done; wait
for f in "$D"/*; do echo "$(basename $f)  lost $(grep -o 'lost [0-9]*' $f | awk '{s=s" "$2;t+=$2}END{print t"  ("s" )"}')  lowest health $(grep -o 'low [0-9]*' $f | awk '{s=s" "$2;t+=$2}END{print int(t/NR)"%"}')  turns $(grep -o 'turns [0-9.]*' $f | awk '{t+=$2}END{printf "%.1f",t/NR}')  $(grep -c 'ERR\|STUCK' $f) errors"; grep -m2 "ERR\|STUCK" $f; grep "did" $f | cut -c1-230; done; rm -r "$D"
