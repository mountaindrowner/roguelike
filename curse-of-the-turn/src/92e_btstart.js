// ================= the new battles, on trial: straight in =================
// who goes down: a job, dressed for it, with or without friends
function btParty(job,friends){const nm=party&&party[0]&&party[0].name||'Stranger',o=mkHero('hero',nm,null,job),L=leader()||{x:1,y:1};o.x=o.rx=L.x;o.y=o.ry=L.y;o.nt=clock;party=[o];jobInit(o);o.rags=0;setActor(o);const G=JOB_GEAR[job];for(const id of[G.w[0],G.a[0]]){inv.gear.push(id);equip(o,id)}
 if(friends){joinParty('pip');joinParty('grell')}for(const h of party){h.hp=h.max;h.down=false}partySig='';abSig='';hud();return o}
function btDown(){const w=WINDINGS.cellar,st=flags.wind_cellar=flags.wind_cellar||{runs:0,clears:1,hist:[]};if(!st.clears)st.clears=1;for(const k of['enter','fight','nest','land'])flags['tw_'+k]=1;return w}
