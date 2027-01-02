# every script of chapters 1 to 5, four at a time, under the new fights: sh chap.sh [page]   -> cam/chap/<script>.txt
export PAGE=${1:-'index.html?turn'}; unset GX; mkdir -p cam/chap; # the plain pen: the other is too slow without a graphics card for the time the scripts allow
 rm -f cam/chap/*.txt
printf '%s\n' "c01_play" "c01_ways a" "c01_ways b" "c01_ways c" "c04_roots bowl" "c04_roots dark" "c04_grell join" "c04_grell stay" "c04_mess" "c04_outside home" "c04_keep_all" "c05_night alone" "c05_eye" "c05_missed" "c05_oldsave" "c05_party" | xargs -P4 -I{} sh -c 'n=$(echo {} | tr " " _); set -- {}; s=$1; shift; timeout 170 node $s.js $* > cam/chap/$n.txt 2>&1; echo "exit $?" >> cam/chap/$n.txt'
echo done > cam/chap/DONE
