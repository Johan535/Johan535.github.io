const $=id=>document.getElementById(id),en=new URLSearchParams(location.search).get('lang')==='en';
const t=(cn,eng)=>en?eng:cn;
function translate(){
 if(!en)return;
 document.documentElement.lang='en';
 document.title='Junhan Wang · Portfolio';
 document.querySelectorAll('[data-en]').forEach(n=>n.textContent=n.dataset.en);
 document.querySelectorAll('a[href]').forEach(a=>{if(!/^(https?:|#)/.test(a.getAttribute('href'))&&a.pathname.endsWith('.html')&&!/devops|telecom/.test(a.pathname))a.search='?lang=en'});
 $('lang').textContent='中文';
}
$('lang').onclick=()=>{const u=new URL(location.href);if(en)u.searchParams.delete('lang');else u.searchParams.set('lang','en');location.href=u};
translate();
