const H=require('./H.js'),{AFTER}=require('./c06_post.js');const part=process.argv[2]||'cone';
const B=AFTER+"flags.win=flags.winDoor=1;qs.north=3;flags.rimeSeen=flags.rimeWon=flags.rimeNight=flags.letter=flags.sock=1;qs.letter=1;flags.sled='left';clock+=117000;P.lv=7;P.max=P.hp=64;P.atk+=5;"+(part==='wolves'?'':'flags.ridgeWolves=1;');
H.run('c06g_'+part,async h=>{const st=()=>h.ev(()=>JSON.stringify([P.x,P.y,cutscene,flags.gateSeen,flags.gateTube,Q('north'),$('quest').innerText,hhmm()]));
 await h.start(B,'wolfgate','start');await h.sleep(1500);await h.shot('in');h.log(await h.ev(()=>JSON.stringify(decorAudit())));
 const at=async(x,y,w)=>{await h.ev(([x,y])=>{P.x=P.rx=x;P.y=P.ry=y;fov()},[x,y]);await h.sleep(w||500)};
 if(part==='cone'){await at(18,15,900);await h.shot('near');h.log(await h.say());await h.sleep(600);for(const k of['wgdig','wgseam','wghang'])await h.press(k);await h.press('wggate','Throw');await h.sleep(300);await h.shot('c1');await h.sleep(900);await h.shot('c2');h.log(await h.say());h.log(await st());await h.sleep(2600);await h.shot('tube');h.log(await h.say());await h.sleep(700);h.log(await st())}
 else if(part==='steps'){await at(20,13,900);await h.say();for(let i=0;i<5;i++){await h.key('ArrowUp');await h.sleep(420);if(i===2)await h.shot('s1');if(i===3)await h.shot('s2')}await h.sleep(300);await h.shot('s3');await h.sleep(900);h.log(await h.say());h.log(await st());await h.sleep(2500);h.log(await h.say());await at(40,18,700);await h.shot('east');for(const k of['wgtube','wgsign'])await h.press(k);h.log(await st(),await h.ev(()=>JSON.stringify(goalPoint())))}
 else{await at(26,17,1200);await h.shot('w');h.log(await h.ev(()=>JSON.stringify(mons.map(m=>[m.k,m.x,m.y]))))}
},{max:62000});
