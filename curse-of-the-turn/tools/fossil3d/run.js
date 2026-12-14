const {fossilModel}=require('./model.js'),{renderSDF}=require('./render.js'),{paintFossil}=require('./paint.js');const fs=require('fs');
const a=process.argv;const t0=Date.now();const W=+(a[5]||140),H=+(a[6]||96);
const px=renderSDF(fossilModel(),{w:W,h:H,cx:W/2,cy:H*.55,scale:+(a[2]||1.05),pitch:+(a[3]||.42),yaw:+(a[4]||-.55),ss:2});
fs.writeFileSync('px.json',JSON.stringify(paintFossil(px,{outline:'#141010'})));console.log('ms',Date.now()-t0);
