// node c12_case_pics.js : every picture of the third chair, held up one after another (crops land in cam/)
const H=require('./H.js'),{B}=require('./c12_lib.js');
H.run('c12p',async h=>{await h.start(B,'heartfall','start');await h.sleep(700);
 const L=[['paper0','CSE.pg=CSE.pgTo=0;c6Show(csePaperP,{w:220,h:124,s:5,top:"3%"})'],['paper1','CSE.pgTo=1',1900],['hand0','CSE.hk=0;c6Show(cseHandP,{w:210,h:118,s:5,top:"3%"})',1700],['hand1','CSE.hf=1;CSE.hl=.9',500],['hand2','CSE.hk=.55',300],['hand3','CSE.hk=1;CSE.hl=0',300],['plate0','CSE.pan=CSE.panTo=0;c6Show(csePlateP,{w:200,h:116,s:5,top:"3%"})'],['plate1','CSE.panTo=1',3600],['page','c6Show(csePageP,{w:200,h:120,s:5,top:"3%"})',1500],
  ['back0','CSE.rd={n:2,s:CSENM[2],i:0};c6Show(cseBackP,{w:210,h:120,s:5,top:"3%"})'],['back1','flags.cseN=[[1,2,1],[2,5,1],[3,9,1],[4,6,1],[5,1,1]];CSE.rd={n:9,s:CSENM[9],i:0}',300],['back2','CSE.rd={n:14,s:CSEWN[2],i:2}',300],['back3','CSE.full=[...cseList(),...Array(34).fill("")]',300]];
 for(const[n,js,ms]of L){if(process.argv[2]&&!n.startsWith(process.argv[2]))continue;await h.ev(js=>{eval(js)},js);await h.sleep(ms||600);await h.ev(()=>{C6.img.style.height='620px'});await h.sleep(150);await h.shot(n)}
},{max:60000});
