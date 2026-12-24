
const S=[
['Web development','Websites built to work well on any phone or computer.','Business, school and portfolio sites|Redesign and maintenance|Databases, APIs and security','Businesses, schools, institutions'],
['Online surveys','Collect answers digitally and understand them.','Questionnaire and survey design|Google Forms and data collection|Analysis and reporting','NGOs, researchers, institutions'],
['Motion graphics','Moving visuals that explain your message.','Explainer and promotional videos|Social adverts and product animation|Logo animation','Brands, campaigns, startups'],
['Graphic design','A clear, consistent look for your brand.','Logos and brand identity|Flyers, posters and brochures|Business cards and social graphics','Entrepreneurs and organisations'],
['Brand automation','Less repetitive work, faster replies.','Lead and inquiry collection|Automated notifications|Social and business workflows','Small and growing businesses']];
const $=id=>document.getElementById(id);
function show(i){$('panel').children[i].scrollIntoView()}
function pick(i){const c=$('chips').children[i];c.className='on';c.setAttribute('aria-pressed',true)}
S.forEach((s,i)=>{const d=document.createElement('div');d.className='panel';
d.innerHTML=`<h2>${s[0]}</h2><p>${s[1]}</p><h3>What is included</h3><ul>${s[2].split('|').map(x=>'<li>'+x+'</li>').join('')}</ul><p><b>Suits:</b> ${s[3]}</p><p>Sample work: demonstration content coming soon.</p><button class="fill">Request a quote</button>`;
d.querySelector('button').onclick=()=>{pick(i);location.hash='contact'};$('panel').append(d);
const c=document.createElement('button');c.textContent=s[0];c.type='button';c.setAttribute('aria-pressed',false);c.onclick=()=>c.setAttribute('aria-pressed',c.classList.toggle('on'));$('chips').append(c)});
document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{location.hash='services';setTimeout(()=>show(+b.dataset.go),50)});
function route(){const p=['about','services','contact'].includes(location.hash.slice(1))?location.hash.slice(1):'home';document.querySelectorAll('main>section').forEach(s=>s.hidden=s.id!=p);document.querySelectorAll('nav a').forEach(a=>a.hash=='#'+p?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));scrollTo(0,0)}
function theme(t){document.documentElement.dataset.theme=t;$('theme').textContent=t=='dark'?'Light mode':'Dark mode'}
let saved='light';try{saved=localStorage.getItem('theme')||'light'}catch(e){}theme(saved);
$('theme').onclick=()=>{const t=document.documentElement.dataset.theme=='dark'?'light':'dark';theme(t);try{localStorage.setItem('theme',t)}catch(e){}};
onhashchange=route;route();
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a){e.preventDefault();location.hash=a.hash}});
$('msg').oninput=e=>$('count').textContent=e.target.value.length+' / 1000';
$('form').onsubmit=async e=>{e.preventDefault();const f=e.target,st=$('status'),btn=f.querySelector('button.fill');
const picked=[...document.querySelectorAll('#chips .on')].map(c=>c.textContent);
if(!picked.length){st.textContent='Choose at least one service.';return}
$('chosen').value=picked.join(', ');btn.disabled=true;st.textContent='Sending…';
try{const r=await fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(new FormData(f))});
if(!r.ok)throw new Error();st.textContent='Thank you. Your inquiry has been sent.';f.reset();$('count').textContent='0 / 1000';
document.querySelectorAll('#chips .on').forEach(c=>{c.className='';c.setAttribute('aria-pressed',false)})}
catch(x){st.textContent='Your inquiry was not sent. Please try again later.'}finally{btn.disabled=false}};


const dots=document.getElementById('dots'),pop=document.getElementById('pop');
const menuOpen=o=>{pop.hidden=!o;dots.setAttribute('aria-expanded',o)};
document.addEventListener('click',e=>menuOpen(e.target===dots?pop.hidden:pop.contains(e.target)&&!pop.hidden));
addEventListener('keydown',e=>{if(e.key=='Escape')menuOpen(false)});
