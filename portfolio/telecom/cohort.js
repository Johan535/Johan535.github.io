function generate(){
 let seed=535;
 const draw=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 return Array.from({length:2400},(_,i)=>{
  const campaign=i<1200?'A':'B', age=18+Math.floor(draw()*8), channel=draw()<.48?'SMS':'App', plan=[39,59,89][Math.floor(draw()*3)];
  const opened=+(draw()<(channel==='App'?.65:.42)+(campaign==='B'?.06:0));
  const applied=+(opened&&draw()<(age<22?{39:.50,59:.34,89:.22}:{39:.37,59:.51,89:.38})[plan]);
  const activated=+(applied&&draw()<.74);
  return {campaign,user_id:i+1,age,channel,plan,opened,applied,activated};
 });
}
function selectRows(data,campaign,age,channel){return data.filter(r=>(!campaign||campaign===r.campaign)&&(!channel||channel===r.channel)&&(!age||(age==='18–21'?r.age<22:r.age>=22)))}
function totals(data){const n=k=>data.reduce((s,r)=>s+r[k],0);return [data.length,n('opened'),n('applied'),n('activated')]}
function byPlan(data){return [39,59,89].map(p=>{const counts=totals(data.filter(r=>r.plan===p));return {p,counts,rate:counts[3]/counts[0]}})}
function csv(rows){return [Object.keys(rows[0]).join(','),...rows.map(r=>Object.values(r).join(','))].join('\r\n')}
if(typeof module!=='undefined')module.exports={generate,selectRows,totals,byPlan,csv};
