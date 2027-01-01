# all four jobs through Act I: sh bt_act.sh [alone|friends] [think] [press] [runs]
for j in fighter ranger rogue tiefling; do PAGE='index.html?turn' timeout 110 node bt_act.js $j ${1:-alone} ${2:-1} ${3:-.5} ${4:-1} > cam/act_$j.txt 2>&1 & done; wait; cat cam/act_*.txt | grep -v END
