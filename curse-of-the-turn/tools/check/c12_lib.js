// what every C12 test needs: the state at the end of C11, and hands. B: nothing of C12 done yet.
// AT.case / names / govern / lifted / homed / reset / mark / stew: everything up to and including that step is done
const{B,kit}=require('./c11_lib.js');
exports.B=B+"flags.bw=1;flags.bwEat=1;flags.bwN=9;flags.drake='off';flags.hook=1;flags.climb='path';flags.lookdown=1;flags.lip=1;flags.fork=1;flags.hf=1;flags.hftalk=1;flags.cradle=1;flags.glass=1;flags.still=1;flags.collar=1;flags.c11end=1;flags.sparePetal=1;flags.brass=1;flags.winDoor=1;flags.win=1;flags.hour_taken=1;flags.feast_done=1;flags.dtold=1;qs.ember=6;qs.crown=7;";
const STEPS=['case','chairs','govern','lifted','homed','reset','mark','stew'];exports.AT={};
STEPS.forEach((k,i)=>{exports.AT[k]=(i?'':"flags.orris=1;qs.crown=8;")+STEPS.slice(0,i+1).map(q=>'flags.'+q+'=1;').join('')+(i?"flags.orris=1;qs.crown=8;":'')+'qs.home='+i+';'});
exports.AT.names=exports.AT.chairs;exports.kit=kit;
