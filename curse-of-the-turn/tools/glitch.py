import sys, numpy as np, scipy.io.wavfile as wf, scipy.signal as ss
inp,out,seed,amt=sys.argv[1],sys.argv[2],int(sys.argv[3]),float(sys.argv[4])
sr,x=wf.read(inp); x=x.astype(np.float64); x=x if x.ndim==1 else x.mean(1)
rng=np.random.default_rng(seed); n=len(x); dl=max(.45,(n/sr-3.2)/4.5)
# onsets from a 10 ms RMS envelope
hop=int(.01*sr); env=np.sqrt(np.convolve(x**2,np.ones(hop)/hop,'same'))[::hop]; env/=env.max()+1e-9
on=[i*hop for i in range(3,len(env)) if env[i]>.18 and env[i-3]<.09]
want=max(1,int(round(amt*2.5*dl)))
loud=[i*hop for i in range(len(env)) if env[i]>.35]
while len(on)<want and loud:
    c=int(rng.choice(loud))
    if all(abs(c-o)>.25*sr for o in on): on.append(c)
    loud=[l for l in loud if abs(l-c)>.25*sr]
L=x.copy(); R=x.copy()
def region(lo,hi):
    a=int(rng.integers(max(0,lo),max(lo+1,hi))); return a
# 1. stutters: repeat a short slice at word onsets (buffer-repeat glitch)
k=min(len(on),max(1,int(round(amt*2.5*dl))))
for o in rng.choice(on,k,replace=False) if on else []:
    sl=int(sr*rng.uniform(.035,.085)); reps=int(rng.integers(3,7)); seg=x[o:o+sl].copy()
    if len(seg)<sl: continue
    w=np.hanning(64); seg[:32]*=w[:32]; seg[-32:]*=w[32:]
    rep=np.concatenate([seg*(1-.08*i) for i in range(reps)])
    ins=np.concatenate([rep,np.zeros(0)]); a=o; b=min(n,o+len(ins))
    pan=rng.uniform(-.6,.6)
    L[a:b]=ins[:b-a]*(1-pan*.5); R[a:b]=ins[:b-a]*(1+pan*.5)
# 2. bit-crush / sample-hold windows
for _ in range(int(round(amt*4*dl))):
    a=region(0,n-int(.3*sr)); d=int(sr*rng.uniform(.08,.3)); hold=int(rng.integers(6,22)); bits=int(rng.integers(3,6))
    for C in (L,R):
        s=C[a:a+d]; h=np.repeat(s[::hold],hold)[:len(s)]; q=2**bits; C[a:a+d]=np.round(h*q)/q
# 3. dropouts and reversed slivers
for _ in range(int(round(amt*3*dl))):
    a=region(0,n-int(.1*sr)); d=int(sr*rng.uniform(.02,.07))
    if rng.random()<.5: L[a:a+d]*=.05; R[a:a+d]*=.05
    else: L[a:a+d]=L[a:a+d][::-1]; R[a:a+d]=R[a:a+d][::-1]
# 4. a tape-stop pitch dive on the tail of the line (sometimes)
if rng.random()<amt*.45:
    last=max([o for o in on] or [0]); a=last; d=n-a
    if d>sr*.3:
        t=np.linspace(0,1,d); speed=1-.55*t**1.6; pos=np.cumsum(speed); pos=pos/pos[-1]*(d-1)*.75
        for C in (L,R): seg=C[a:].copy(); C[a:]=np.interp(pos,np.arange(d),seg)*np.linspace(1,.6,d)
y=np.stack([L,R],1)
# 5. fuzz: hard-clipped, band-limited copy blended in + tanh saturation overall
g=np.abs(y).max()+1e-9; y/=g
b,a=ss.butter(2,[180/(sr/2),3800/(sr/2)],'band'); fz=ss.lfilter(b,a,y,axis=0)
fz=np.clip(fz*9,-.55,.55); fz=np.sign(fz)*np.abs(fz)**.7
sat=np.tanh(y*2.6)/np.tanh(2.6); y=(.5*y+.5*sat)*.75+fz*.38*amt
# 6. faint digital crackle in the gaps
cr=(rng.random(y.shape)<.0006)*rng.uniform(-.25,.25,y.shape)*np.where(env.repeat(hop)[:n,None]>.08,env.repeat(hop)[:n,None],0)
y+=cr*amt
y/=np.abs(y).max()+1e-9
print(f'{out}: onsets={len(on)} stutters={k} crush={int(round(amt*4*dl))} drops={int(round(amt*3*dl))}')
wf.write(out,sr,(y*.9).astype(np.float32))
