const $=id=>document.getElementById(id);
function save(name,value){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([value],{type:'text/plain;charset=utf-8'}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500)}
const all=generate(), pct=x=>(100*x).toFixed(2)+'%';
const bars=(label,number,ratio)=>'<div class="bar"><div>'+label+'<strong>'+number+'</strong></div><meter min="0" max="1" value="'+ratio+'"></meter></div>';
function render(){
 const cohort=selectRows(all,$('campaign').value,$('age').value,$('channel').value),f=totals(cohort),rows=byPlan(cohort);
 const stages=['触达','打开','申请','开通'];
 $('funnel').innerHTML=f.map((n,i)=>bars(stages[i],n+' · '+pct(n/f[0]),n/f[0])).join('');
 const sorted=[...rows].sort((a,b)=>b.rate-a.rate),best=sorted[0];
 $('plans').innerHTML=rows.map(r=>bars('¥'+r.p,pct(r.rate),r.rate/best.rate)).join('');
 $('rows').innerHTML=rows.map(r=>'<tr>'+['¥'+r.p,...r.counts,pct(r.rate)].map(n=>'<td>'+n+'</td>').join('')+'</tr>').join('');
 const loss=f.slice(1).map((n,i)=>f[i]-n),k=loss.indexOf(Math.max(...loss));
 $('insight').textContent='这组样本中，¥'+best.p+' 档开通率最高，达到 '+pct(best.rate)+'。人数流失最多的环节是「'+stages[k]+' → '+stages[k+1]+'」，相差 '+loss[k]+' 人。建议优先核查该环节，再通过随机对照实验验证调整效果。';
 $('export').onclick=()=>save('events.csv',csv(cohort));
 $('sql').textContent='SELECT plan, COUNT(*) AS reached, SUM(opened), SUM(applied),\n       SUM(activated), ROUND(100.0 * SUM(activated) / COUNT(*), 2) AS rate\nFROM events GROUP BY plan ORDER BY plan;';
}
$('filters').onchange=render;$('reset').onclick=()=>{document.querySelectorAll('select').forEach(s=>s.selectedIndex=0);render()};render();
