// Read Aloud: word-by-word highlight, per-section Listen, master "Read to the end"
(function(){
let Q=[],I=0,rate=1,V=null,on=false,paused=false,wi=0,tok=0;
const $=id=>document.getElementById(id);
function pickV(){const v=speechSynthesis.getVoices();return v.find(x=>/female/i.test(x.name)&&/^en/i.test(x.lang))||v.find(x=>x.lang==='en-GB')||v.find(x=>/^en/i.test(x.lang))||v[0]||null}
speechSynthesis.onvoiceschanged=()=>{V=pickV()};V=pickV();
const st=m=>{$('raSt').textContent=m};
function wrap(el){if(el.__w)return el.__w;const words=[],nodes=[];const tw=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);while(tw.nextNode())nodes.push(tw.currentNode);
 nodes.forEach(t=>{const parts=t.textContent.split(/(\s+)/);const f=document.createDocumentFragment();parts.forEach(p=>{if(!p)return;if(/^\s+$/.test(p)){f.appendChild(document.createTextNode(p));return}const s=document.createElement('span');s.className='w';s.textContent=p;f.appendChild(s);words.push(s)});t.parentNode.replaceChild(f,t)});
 let txt='',offs=[];words.forEach((w,i)=>{if(i)txt+=' ';offs.push(txt.length);txt+=w.textContent});return el.__w={words,offs,txt}}
function clr(){document.querySelectorAll('.rd.ra').forEach(e=>e.classList.remove('ra'));document.querySelectorAll('.w.wa').forEach(e=>e.classList.remove('wa'))}
function next(from){if(I>=Q.length){clr();on=false;st('Finished.');$('raPause').textContent='⏸ Pause';return}
 const el=Q[I];clr();el.classList.add('ra');el.scrollIntoView({behavior:'smooth',block:'center'});
 const W=wrap(el),s=from||0,so=W.offs[s]||0,txt=W.txt.slice(so),my=++tok;
 const u=new SpeechSynthesisUtterance(txt);u.rate=rate;if(V)u.voice=V;
 u.onboundary=e=>{if(my!==tok||(e.name&&e.name!=='word'))return;let k=s;while(k+1<W.offs.length&&W.offs[k+1]<=so+e.charIndex)k++;wi=k;document.querySelectorAll('.w.wa').forEach(x=>x.classList.remove('wa'));if(W.words[k])W.words[k].classList.add('wa')};
 u.onend=u.onerror=()=>{if(my!==tok)return;wi=0;I++;next()};speechSynthesis.speak(u);st('Reading '+(I+1)+' / '+Q.length)}
function start(els){tok++;speechSynthesis.cancel();Q=els.filter(e=>e.textContent.trim());I=0;wi=0;paused=false;on=true;$('raPause').textContent='⏸ Pause';next()}
function all(){return[...document.querySelectorAll('.rd')]}
window.addEventListener('DOMContentLoaded',()=>{
 $('raAll').onclick=()=>{const els=all();let s=els.findIndex(e=>e.getBoundingClientRect().bottom>80);start(els.slice(Math.max(s,0)))};
 $('raTop').onclick=()=>start(all());
 $('raPause').onclick=()=>{if(!on)return;if(!paused){paused=true;tok++;speechSynthesis.cancel();st('Paused.');$('raPause').textContent='▶ Resume'}else{paused=false;$('raPause').textContent='⏸ Pause';next(wi)}};
 $('raStop').onclick=()=>{tok++;paused=false;on=false;speechSynthesis.cancel();clr();st('Stopped.');$('raPause').textContent='⏸ Pause'};
 $('raSp').oninput=e=>{rate=parseFloat(e.target.value);$('raSv').textContent=rate.toFixed(1)+'x';if(on&&!paused){tok++;speechSynthesis.cancel();next(wi)}};
 document.querySelectorAll('.lis').forEach(b=>b.onclick=()=>{const sec=b.closest('section');const els=all();const first=sec.querySelector('.rd');start(els.slice(els.indexOf(first)))});
});
})();
