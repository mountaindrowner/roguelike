// node c12_supper_look.js name map spawn AT-key "extra js" hour x,y ... : stand here and there in this part's state, and look
const H=require('./H.js'),{B,AT}=require('./c12_lib.js');const[,,nm,m,at,k,js,hr,...pts]=process.argv;
H.run('c12s_'+nm,async h=>{await h.start(B+(AT[k]||'')+"clock=((("+(hr||12)+"-6)*60)+1440*20)*100;nextTick=clock+100;"+(js||''),m,at);await h.sleep(900);await h.ev(()=>{if(dlg)closeDlg();c6Hide();cutscene=null;C6.cam=null});await h.clean();
 h.log(await h.ev(()=>[cur.id,P.x,P.y,hhmm(),qs.home,$('quest').innerText.replace(/\n/g,' / ')].join(' ')));
 if(!pts.length)await h.shot('0');for(const q of pts){const[x,y]=q.split(',').map(Number);await h.ev(([x,y])=>{P.x=P.rx=x;P.y=P.ry=y;fov()},[x,y]);await h.sleep(1300);await h.shot(q.replace(',','_'))}
},{max:60000});
