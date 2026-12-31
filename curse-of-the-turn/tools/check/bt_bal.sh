# the balance table: four jobs, thinking and mashing, alone and with friends (two at a time)
cd "$(dirname "$0")"; N=${1:-6}; run(){ timeout 78 node bt_bot.js $1 $2 $3 $4 $N $5 | head -${L:-1}; }
case ${2:-a} in a) for j in fighter ranger rogue tiefling; do run $j alone 1 .5 1 & done;; b) for j in fighter tiefling; do run $j alone 0 .2 1 & run $j friends 1 .5 1 & done;; c) for j in fighter ranger rogue tiefling; do run $j alone 1 .5 0 & done;; esac; wait
