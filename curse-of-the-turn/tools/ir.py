import numpy as np, scipy.signal as ss, scipy.io.wavfile as wf
sr=44100; T=4.2; n=int(sr*T); rng=np.random.default_rng(7)
t=np.arange(n)/sr
ch=[]
for c in range(2):
    x=rng.standard_normal(n)
    # frequency-dependent decay: split low/high, highs die faster (cold stone hall)
    b,a=ss.butter(2,1800/(sr/2)); lo=ss.lfilter(b,a,x); hi=x-lo
    y=lo*np.exp(-t*6.9/3.6)+0.35*hi*np.exp(-t*6.9/1.1)
    y[:int(.018*sr)]=0                         # pre-delay
    for d,g in [(.023,.5),(.037,.38),(.051,.3),(.069,.22),(.083,.18)]:
        i=int((d+.004*c)*sr); y[i]+=g*(1 if rng.random()>.5 else -1)
    y*=np.minimum(1,t/.06)                     # soft onset
    ch.append(y)
ir=np.stack(ch,1); ir/=np.abs(ir).max()
wf.write('/tmp/claude-0/s/651263914179/scratchpad/vo/ir.wav',sr,(ir*.9).astype(np.float32))
