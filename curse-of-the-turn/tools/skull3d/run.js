const {skullModel}=require('./model.js'),{renderSDF}=require('./render.js'),{paintPix}=require('./paint.js');const fs=require('fs');
const t0=Date.now();const px=renderSDF(skullModel(),{w:44,h:34,cx:22,cy:17,scale:+(process.argv[2]||.9),pitch:+(process.argv[3]||.32)});const img=paintPix(px,{outline:'#1c1218',cx:22,eyeX:3.4});
fs.writeFileSync('px.json',JSON.stringify(img));console.log('ms',Date.now()-t0);
