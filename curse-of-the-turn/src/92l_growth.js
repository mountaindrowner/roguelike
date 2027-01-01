// ================= the new battles: how he grows, what it pays, what he can carry =================
// Every level is the same plain gift: five health, one attack. Choices live in the jobs, not in cards. Each level asks for a little more than the last, never a lot more.
// Aims for the story: 3 leaving the cellar, 7 at Verek, 10 entering the snow. Counted in tools/check/bt_supply.js.
const BTGR={hp:5,atk:1,first:70,more:14,pots:6};
const btNeed=lv=>BTGR.first+BTGR.more*(lv-1);
// how hard the ordinary creatures of a place are: [health, attack]. Set with tools/check/bt_act.js, for him alone, thinking, at the level he gets there
const BTAREA={'cellar#1':[.8,.75],'cellar#2':[.9,.85],'cellar#3':[1,.95],'cellar#4':[.8,.9],road:[1.35,1.15],grove:[1.7,1.4],capwood:[1.85,1.5],toll:[2,1.6],'rot#1':[1.9,1.6],'rot#2':[1.9,1.65],keep:[1.15,1.25]},BTAREA0=[1.18,1.1];
const btTune=()=>BTAREA[BTH.area]||BTAREA0;
function btUpOne(h){h.lv++;h.next=btNeed(h.lv);h.max+=BTGR.hp;h.hp=Math.min(h.max,h.hp+BTGR.hp);h.atk+=BTGR.atk}
function btLevel(x){let up=0;for(const h of party){h.xp+=Math.round(x*h.xpMult);while(h.xp>=h.next){h.xp-=h.next;btUpOne(h);if(h===leader())up=h.lv}}hud();return up}
{const f=gainXP;gainXP=function(x){if(!btNew())return f(x);const h=P;h.xp+=x;while(h.xp>=h.next){h.xp-=h.next;btUpOne(h);if(h!==leader())continue;const lv=h.lv;later(.25,()=>{bigText('LEVEL '+lv,'#ffd23a','+'+BTGR.hp+' health, +'+BTGR.atk+' attack');SFX.level();flash('#ffd23a',.2);for(let i=0;i<3;i++)later(i*.12,()=>ring(wx(h),wy(h),'#ffd23a',30+i*14,2))})}}}
{const f=mkHero;mkHero=function(){const h=f.apply(this,arguments);if(BTL.on){h.next=btNeed(1);h.g2=1}return h}}
{const f=joinParty;joinParty=function(cid){const had=party.some(h=>h.cid===cid);f.apply(this,arguments);if(!btNew()||had)return;const h=party.find(q=>q.cid===cid);if(h&&h.lv>1)btRegrow(h)}}
// somebody who grew by the old rules, as they would be by the new ones
function btRegrow(h){const n=h.lv-1;h.max+=n*(BTGR.hp-3);h.hp=h.max;h.atk+=n*BTGR.atk-Math.floor(n/2);h.next=btNeed(h.lv);h.xp=0;h.g2=1}
// talents and Echoes come off a saved game exactly as they went on, and the levels pay them back
function btOld(h){if(!h||h.g2)return;const n=h.perks||{};for(const id in n){const p=PERKS.find(q=>q.id===id);if(!p)continue;for(let i=0;i<n[id];i++){const c=JSON.parse(JSON.stringify(h)),b=JSON.parse(JSON.stringify(h)),I=inv;inv=JSON.parse(JSON.stringify(inv));withP(c,()=>p.f());inv=I;for(const k in c)if(typeof c[k]==='number'&&k!=='hp'&&c[k]!==b[k])h[k]=+(h[k]-(c[k]-(b[k]||0))).toFixed(3)}}h.perks={};btRegrow(h)}
{const f=loadGame;loadGame=function(){const r=f.apply(this,arguments);if(r&&BTL.on){for(const h of[...party,...(inv.bench||[])])btOld(h);if(inv.echoes){inv.echoes=[];inv.echoOn=[]}perkQ=[];hud()}return r}}
{const f=queuePerk;queuePerk=function(t,s,r,hero){if(!btNew()&&!BTL.st)return f.apply(this,arguments);const h=hero||P;if(/LEVEL/.test(t))return;h.max+=8;h.hp+=8;later(.4,()=>bigText('STRONGER','#ffd23a','+8 health, for good'))}}
// ---------- what he can carry ----------
const btPotFull=()=>{ftext(wx(P),wy(P)-34,'SIX IS ALL HE CAN CARRY','#ff9a8a',.8,1.3)};
C6.fr.push(()=>{if(BTL.on&&inv&&inv.pot>BTGR.pots){inv.pot=BTGR.pots;if(!BTL.st)btPotFull();hud()}});
{const f=buyThing;buyThing=function(k){if(BTL.on&&k==='pot'&&inv.pot>=BTGR.pots){SFX.deny();log('Six potions is all you can carry.','#ff8a7a');return false}return f.apply(this,arguments)}}
