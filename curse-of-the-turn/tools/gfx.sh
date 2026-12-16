#!/bin/bash
# gfx.sh in.mp3 out.mp3 seed amount [wet]
in=$1; out=$2; seed=$3; amt=$4; wet=${5:-0.48}; b=$(basename $in .mp3)
ffmpeg -v error -y -i "$in" -filter_complex "
[0:a]aresample=44100,highpass=f=55,apad=pad_dur=3.2,asplit=3[a][b][c];
[a]rubberband=pitch=0.87:tempo=0.96:transients=smooth:window=long[main];
[b]rubberband=pitch=0.5:tempo=0.96:window=long,lowpass=f=420,volume=0.45[sub];
[c]rubberband=pitch=0.84:tempo=0.96:window=long,adelay=28,highpass=f=900,volume=0.22[dbl];
[main][sub][dbl]amix=inputs=3:normalize=0,equalizer=f=140:t=q:w=1:g=3,equalizer=f=420:t=q:w=1.2:g=-3" -ac 1 -c:a pcm_f32le tmp/$b.pre.wav
python3 -I glitch.py tmp/$b.pre.wav tmp/$b.gl.wav $seed $amt
ffmpeg -v error -y -i tmp/$b.gl.wav -i ir.wav -filter_complex "
[0:a]equalizer=f=2800:t=q:w=1.4:g=2,asplit[d][w];
[w][1:a]afir=dry=1:wet=1:gtype=none,volume=$wet[rv];
[d][rv]amix=inputs=2:normalize=0,areverse,silenceremove=start_periods=1:start_threshold=-60dB,areverse,
 loudnorm=I=-16:TP=-1.5:LRA=11,aresample=44100" -ac 2 -b:a 128k "$out"
