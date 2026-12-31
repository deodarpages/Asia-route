import {initializeApp} from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';
import * as A from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';
import * as F from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js';
import {config,DEV_EMAIL} from './config.js';
const RAW=`Koshi|Mount Everest|27.99|86.93|m|Nepali, Maithili|Mar–May, Oct–Nov|-30 to -10 at summit|Ilam, Halesi
Madhesh|Janaki Temple|26.73|85.93|t|Maithili, Bhojpuri|Oct–Mar|10 to 35|Dhanusha Dham, Gadhimai
Bagmati|Pashupatinath|27.71|85.35|t|Nepali, Nepal Bhasa|Oct–Nov, Mar–Apr|3 to 29|Boudha, Chitwan
Gandaki|Machapuchare|28.50|83.95|m|Nepali, Gurung|Oct–Nov, Mar–Apr|-10 to 15 in foothills and above|Pokhara, Muktinath
Lumbini|Maya Devi Temple|27.47|83.28|t|Nepali, Tharu, Bhojpuri|Oct–Mar|10 to 37|Tansen, Bardiya
Karnali|Rara Lake|29.53|82.09|w|Nepali|Apr–May, Sep–Oct|-5 to 22|Shey Phoksundo, Sinja
Sudurpashchim|Khaptad National Park|29.38|81.13|f|Nepali, Doteli|Mar–May, Oct–Nov|0 to 22|Shuklaphanta, Badimalika
Andhra Pradesh|Tirumala Temple|13.68|79.35|t|Telugu|Oct–Feb|18 to 38|Araku, Visakhapatnam
Arunachal Pradesh|Tawang Monastery|27.59|91.86|t|English, Nyishi, Hindi|Mar–May, Oct|-2 to 20|Ziro, Sela Pass
Assam|Kaziranga|26.58|93.17|f|Assamese|Nov–Apr|10 to 33|Majuli, Kamakhya
Bihar|Mahabodhi Temple|24.70|84.99|t|Hindi, Maithili, Bhojpuri|Oct–Mar|9 to 40|Nalanda, Rajgir
Chhattisgarh|Chitrakote Falls|19.21|81.70|w|Hindi, Chhattisgarhi|Jul–Feb|12 to 40|Sirpur, Kanger Valley
Goa|Basilica of Bom Jesus|15.50|73.91|t|Konkani|Nov–Feb|20 to 33|Palolem, Dudhsagar
Gujarat|Statue of Unity|21.84|73.72|o|Gujarati|Nov–Feb|14 to 40|Rann of Kutch, Gir
Haryana|Brahma Sarovar|29.96|76.83|w|Hindi, Haryanvi|Oct–Mar|6 to 41|Sultanpur, Surajkund
Himachal Pradesh|Hidimba Temple, Manali|32.25|77.18|t|Hindi|Mar–Jun, Oct|-2 to 26|Shimla, Spiti
Jharkhand|Hundru Falls|23.45|85.66|w|Hindi, Santali|Oct–Feb|10 to 37|Deoghar, Netarhat
Karnataka|Hampi|15.34|76.46|o|Kannada|Oct–Feb|17 to 38|Mysuru, Coorg
Kerala|Alappuzha backwaters|9.50|76.34|w|Malayalam|Sep–Mar|23 to 34|Munnar, Kochi
Madhya Pradesh|Khajuraho|24.85|79.92|t|Hindi|Oct–Mar|8 to 42|Sanchi, Kanha
Maharashtra|Gateway of India|18.92|72.83|o|Marathi|Nov–Feb|18 to 34|Ajanta, Ellora
Manipur|Loktak Lake|24.55|93.80|w|Meitei (Manipuri)|Oct–Mar|5 to 30|Kangla Fort, Ukhrul
Meghalaya|Nohkalikai Falls|25.28|91.69|w|Khasi, Garo, English|Oct–Apr|8 to 24|Shillong, Dawki
Mizoram|Reiek Peak|23.69|92.60|m|Mizo|Oct–Mar|11 to 29|Aizawl, Vantawng
Nagaland|Kisama Heritage Village|25.62|94.11|o|English, Nagamese|Oct–Apr|8 to 26|Kohima, Dzukou
Odisha|Konark Sun Temple|19.89|86.09|t|Odia|Oct–Feb|16 to 37|Puri, Chilika
Punjab|Golden Temple|31.62|74.88|t|Punjabi|Oct–Mar|5 to 41|Wagah, Anandpur Sahib
Rajasthan|Hawa Mahal|26.92|75.83|o|Hindi, Rajasthani|Oct–Mar|8 to 42|Udaipur, Jaisalmer
Sikkim|Tsomgo Lake|27.37|88.76|w|Nepali, English|Mar–May, Oct–Nov|-5 to 15|Gangtok, Pelling
Tamil Nadu|Meenakshi Temple|9.92|78.12|t|Tamil|Nov–Feb|21 to 39|Mahabalipuram, Ooty
Telangana|Charminar|17.36|78.47|o|Telugu, Urdu|Oct–Feb|15 to 40|Golconda, Warangal
Tripura|Ujjayanta Palace|23.84|91.28|o|Bengali, Kokborok|Oct–Mar|11 to 34|Neermahal, Unakoti
Uttar Pradesh|Taj Mahal|27.18|78.04|o|Hindi, Urdu|Oct–Mar|8 to 42|Varanasi, Ayodhya
Uttarakhand|Kedarnath|30.73|79.07|t|Hindi, Garhwali, Kumaoni|May–Jun, Sep–Oct|-8 to 18|Rishikesh, Nainital
West Bengal|Victoria Memorial|22.54|88.34|o|Bengali|Oct–Mar|14 to 36|Darjeeling, Sundarbans
Andaman and Nicobar|Cellular Jail|11.67|92.75|o|Hindi, Bengali, English|Nov–Apr|23 to 32|Havelock, Neil Island
Chandigarh|Rock Garden|30.75|76.81|o|Hindi, Punjabi|Oct–Mar|6 to 40|Sukhna Lake
Dadra, Nagar Haveli, Daman and Diu|Diu Fort|20.71|70.99|o|Gujarati, Hindi|Oct–Mar|16 to 34|Daman, Silvassa
Delhi|Red Fort|28.66|77.24|o|Hindi, English|Oct–Mar|7 to 41|Qutub Minar, India Gate
Jammu and Kashmir|Dal Lake|34.11|74.87|w|Kashmiri, Urdu, Dogri|Apr–Oct|-3 to 31|Gulmarg, Pahalgam
Ladakh|Pangong Lake|33.75|78.67|w|Ladakhi, Hindi|Jun–Sep|-20 to 22|Leh, Nubra
Lakshadweep|Agatti Island|10.85|72.19|w|Malayalam|Oct–Apr|24 to 33|Bangaram, Kavaratti
Puducherry|Promenade Beach|11.93|79.84|w|Tamil, French|Nov–Feb|22 to 37|Auroville`,X=`Kathmandu and Lukla;Sherpa stew
Janakpur;Maithili thali;Free
Kathmandu;Newari khaja;Free for Hindus, main temple restricted to others
Pokhara;Thakali thali
Bhairahawa;Tharu dishes
Nepalgunj and Talcha;Buckwheat bread
Dhangadhi;Dal bhat
Tirupati;Tirupati laddu
Guwahati or Tezpur;Thukpa
Guwahati or Jorhat;Fish tenga
Gaya;Litti chokha;Free
Raipur and Jagdalpur;Chila
Goa;Fish curry rice;Free
Vadodara;Dhokla
Kurukshetra;Kadhi;Free
Bhuntar or Chandigarh;Siddu
Ranchi;Dhuska
Hosapete;Bisi bele bath
Kochi;Appam and stew
Khajuraho;Poha
Mumbai;Vada pav;Free
Imphal;Eromba
Shillong;Jadoh
Aizawl;Bai
Dimapur and Kohima;Smoked pork
Bhubaneswar;Chhena poda
Amritsar;Amritsari kulcha;Free
Jaipur;Dal baati churma
Gangtok;Momos
Madurai;Jigarthanda;Free
Hyderabad;Hyderabadi biryani
Agartala;Mui borok
Agra;Petha;About ₹50 Indians, ₹1,100 foreigners; mausoleum extra
Gaurikund, then trek;Aloo ke gutke;Free
Kolkata;Rosogolla
Port Blair;Seafood
Chandigarh;Chole bhature
Diu;Seafood
Delhi;Chaat
Srinagar;Rogan josh
Leh;Thukpa
Agatti;Tuna dishes
Puducherry;French-Tamil cuisine;Free`.split('\n');
const R=RAW.split('\n').map((l,i)=>{const v=l.split('|'),x=X[i].split(';');return{s:v[0],n:v[1],y:+v[2],x:+v[3],l:v[5],best:v[6],w:v[7],more:v[8],hub:x[0],food:x[1],fee:x[2]||'Check at the site',np:i<7}});
const $=i=>document.getElementById(i),view=$('view'),money=v=>'₹'+Math.round(v).toLocaleString('en-IN');
const WIKI={2:'Pashupatinath Temple',7:'Venkateswara Temple, Tirumala',9:'Kaziranga National Park',15:'Hidimba Devi Temple',18:'Kerala backwaters',23:'Reiek',24:'Hornbill Festival',36:'Rock Garden of Chandigarh',40:'Pangong Tso',42:'Pondicherry'},cache={};
const wiki=i=>cache[i]||(cache[i]=fetch('https://en.wikipedia.org/api/rest_v1/page/summary/'+encodeURIComponent(WIKI[i]||R[i].n)).then(r=>r.ok?r.json():null).catch(()=>null));
function photos(){document.querySelectorAll('.ph[data-i]').forEach(async e=>{const j=await wiki(+e.dataset.i);if(j?.thumbnail&&!e.firstChild){const m=new Image();m.src=j.thumbnail.source;m.alt=R[e.dataset.i].n;e.append(m);e.insertAdjacentHTML('beforeend',e.closest('[data-go]')?'<small>Wikipedia</small>':`<a href="${j.content_urls.desktop.page}" target="_blank" rel="noopener">Photo: Wikipedia</a>`)}})}
// photo credit links sit inside the card, so the card itself is a div
function cards(list){return `<div class="g">${list.map(r=>{const i=R.indexOf(r);return `<div class="c" data-go="${i}"><div class="ph" data-i="${i}"></div><div><h3>${r.n}</h3>${r.s} · ${r.np?'Nepal':'India'}</div></div>`}).join('')||'<p>No place found.</p>'}</div>`}
function browse(title,first){view.innerHTML=`<h1>${title}</h1><input id="q" placeholder="Search a place or state"><div class="g" style="grid-template-columns:1fr 1fr 1fr"><button data-f="">All</button><button data-f="0">India</button><button data-f="1">Nepal</button></div><div id="list"></div>`;
let f='';const run=()=>{const q=$('q').value.toLowerCase();let l=R.filter(r=>(f===''||+r.np==f)&&(r.n+r.s+r.more).toLowerCase().includes(q));if(first&&!q&&f==='')l=[32,26,9,18,42].map(i=>R[i]);$('list').innerHTML=cards(l);photos()};
$('q').oninput=run;view.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{f=b.dataset.f;run()});run()}
const rows=a=>a.map(([k,v])=>`<p><b>${k}</b><br>${v}</p>`).join('');
async function detail(i){const r=R[i];view.innerHTML=`<div class="box"><div class="ph" data-i="${i}"></div><h1>${r.n}</h1>${rows([['History and overview','<span id="hist">Loading…</span>'],['Best time to visit',r.best],['Entry ticket (approximate, verify)',r.fee],['Typical temperature (not live)',r.w+' °C'],['Famous food',r.food],['How to reach',`Travel via ${r.hub}, then continue by local road transport.`],['Nearby highlights',r.more]])}<a href="#plan/${i}"><button class="go">Plan a trip here</button></a></div>`;photos();const j=await wiki(i);if($('hist'))$('hist').textContent=j?.extract?j.extract+' (Text: Wikipedia, CC BY-SA)':'Not available right now.'}
const km=(a,b)=>{const q=Math.PI/180,h=Math.sin((b.y-a.y)*q/2)**2+Math.cos(a.y*q)*Math.cos(b.y*q)*Math.sin((b.x-a.x)*q/2)**2;return 12742*Math.asin(Math.sqrt(h))};
const key=()=>'trips:'+auth.currentUser.uid,trips=()=>{try{return JSON.parse(localStorage.getItem(key()))||[]}catch{return[]}},put=t=>{try{localStorage.setItem(key(),JSON.stringify(t))}catch{alert('Could not save on this device.')}};
function plan(to){const opt=f=>R.map((r,i)=>f(r)?`<option value="${i}">${r.s}: ${r.n}</option>`:'').join('');
view.innerHTML=`<h1>Plan Trip</h1><div class="box"><label>From (India)<select id="a">${opt(r=>!r.np)}</select></label><label>To<select id="b">${opt(()=>1)}</select></label><label>Travel by<select id="m"><option>Flight</option><option>Train</option><option>Bus</option><option>Car</option></select></label><label>Hotel<select id="h"><option value="1000">Budget</option><option value="3000" selected>Mid-range</option><option value="10000">Luxury</option></select></label><label>Days<input id="d" type="number" min="1" value="4"></label><label>Travellers<input id="p" type="number" min="1" value="1"></label><button class="go" id="calc">Show route and cost</button></div><div id="out"></div>`;
$('a').value=38;$('b').value=to??32;let seq=0;
$('calc').onclick=async()=>{const n=++seq,a=+$('a').value,b=+$('b').value,P=R[a],Q=R[b],air=km(P,Q),days=Math.max(1,+$('d').value||1),p=Math.max(1,+$('p').value||1),sea=a!=b&&/Andaman|Lakshadweep/.test(P.s+Q.s);
$('out').textContent='Finding route…';let road=air*1.3,note='estimated';
if(!sea)try{const j=await(await fetch(`https://router.project-osrm.org/route/v1/driving/${P.x},${P.y};${Q.x},${Q.y}?overview=false`,{signal:AbortSignal.timeout(8000)})).json();if(j.routes){road=j.routes[0].distance/1000;note='from OpenStreetMap routing'}}catch{}
if(n!=seq||!$('out'))return;
const modes={Flight:[a==b?0:3000+air*5,a==b?0:air/700+3],Train:[road*1.5,road/55],Bus:[road*1.8,road/40],Car:[road*14/Math.min(p,4),road/45]};
if(sea)for(const k of ['Train','Bus','Car'])delete modes[k];
const m=modes[$('m').value]?$('m').value:'Flight',stay=+$('h').value*(days-1)*Math.ceil(p/2),food=1200*days*p,travel=modes[m][0]*p,total=travel+stay+food;
const xy=r=>[(r.x-67)*10+10,(36-r.y)*10+15],[x1,y1]=xy(P),[x2,y2]=xy(Q),path=`M${x1} ${y1}Q${(x1+x2)/2} ${(y1+y2)/2-40} ${x2} ${y2}`;
$('out').innerHTML=`<div class="box map"><svg viewBox="0 -30 330 370" role="img" aria-label="Route map">${R.map(r=>`<circle cx="${xy(r)[0]}" cy="${xy(r)[1]}" r="2" fill="#7aa9a5"/>`).join('')}<circle cx="${x1}" cy="${y1}" r="6" fill="#e8772e"/><circle cx="${x2}" cy="${y2}" r="6" fill="#fff"/><path d="${path}" fill="none" stroke="#8fd3cb" stroke-dasharray="5"/><path d="M10 0L-7-7-3 0-7 7Z" fill="#e8772e"><animateMotion id="fly" dur="4s" begin="indefinite" repeatCount="indefinite" rotate="auto" path="${path}"/></path></svg><div class="pass"><div><b>${sea?'No road':Math.round(road)+' km'}</b>road</div><div><b>${modes[m][1].toFixed(1)} h</b>by ${m.toLowerCase()}</div><div><b>${money(total)}</b>total</div></div>
<p>🟠 From ${P.n}<br>⚪ To ${Q.n}</p></div><div class="box">
<p><b>${P.n} → ${Q.n}</b></p>${rows([['Road distance',sea?'No road route':`${Math.round(road)} km (${note})`],['Straight line distance',Math.round(air)+' km'],[m+' time (estimate)',modes[m][1].toFixed(1)+' hours'],['Cost of each option, all travellers, one way (estimates)',Object.entries(modes).map(([k,v])=>k+': '+money(v[0]*p)).join('<br>')],['Total budget with '+m,`Travel ${money(travel)}<br>Hotel ${money(stay)}<br>Food ${money(food)}<br><b>Total ${money(total)}</b>`],
['Visa',Q.np?'Indians need none. Most other foreigners get one on arrival: about US$30 (15 days), US$50 (30), US$125 (90).':'No visa for Indians. Foreigners need an Indian visa. Some areas need permits.'],['Currency',Q.np?'₹1 = NPR 1.6':'Indian rupee. About ₹90 per US$ (assumed)'],['Weather (typical, not live)',Q.w+' °C'],['Language',Q.l],['Emergency numbers',Q.np?'Police 100, Ambulance 102, Tourist Police 1144':'112'],['Time difference',Q.np?'Nepal is 15 minutes ahead of India':'None']])}<small>Train and bus routes may not exist directly.</small><button class="go" id="save">Save Trip</button></div>`;
$('fly').beginElement();$('save').onclick=()=>{put([...trips(),{t:`${P.n} → ${Q.n}`,i:`${m}, ${days} days, ${p} traveller(s), ${money(total)}`}]);$('save').textContent='Saved'}}}
let auth,db,me,beat;
function saved(){const t=trips();view.innerHTML='<h1>Saved Trips</h1>'+(t.map((x,i)=>`<div class="box"><b>${x.t}</b><p>${x.i}</p><button data-del="${i}">Remove</button></div>`).join('')||'<p>No saved trips yet.</p>');view.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{t.splice(b.dataset.del,1);put(t);saved()})}
function policy(){view.innerHTML=`<h1>Policy</h1><div class="box">${rows([['What we store','Username, optional photo, visit count and last active time. Google Firebase also keeps your Gmail address for sign-in.'],['Who sees it','You and the developer. Other users cannot. We do not sell it.'],['Saved trips','Kept only in this browser.'],['Other services','Google, Wikipedia and OpenStreetMap routing receive normal web requests, including your IP address. The routing service receives the two places you choose.'],['Estimates','Prices, tickets, weather, visas and distances may be wrong or old. Check official sources. Free to use.']])}<button id="erase">Delete my profile data</button></div>`;
$('erase').onclick=async()=>{if(!confirm('Delete your profile and saved trips?'))return;clearInterval(beat);await F.deleteDoc(F.doc(db,'users',auth.currentUser.uid));try{localStorage.removeItem(key())}catch{}await A.signOut(auth)}}
let stop;const endDev=()=>{stop?.();stop=null};
function dev(){view.innerHTML='<h1>Developer</h1><form class="box" id="df"><input id="pw" type="password" placeholder="Developer password" autocomplete="off" required><button class="go">Unlock</button></form><div id="stats"></div>';
$('df').onsubmit=async ev=>{ev.preventDefault();try{const app=window.devApp||(window.devApp=initializeApp(config,'dev')),da=A.getAuth(app);await A.setPersistence(da,A.inMemoryPersistence);await A.signInWithEmailAndPassword(da,DEV_EMAIL,$('pw').value);$('df').hidden=true;
let u=[];const draw=()=>{const box=$('stats');if(!box)return;const on=x=>Date.now()-(x.seen?.toMillis()||0)<150000;
box.innerHTML=`<div class="pass"><div><b>${u.filter(on).length}</b>live now</div><div><b>${u.length}</b>people</div><div><b>${u.reduce((n,x)=>n+(x.visits||0),0)}</b>visits</div></div><div class="box" id="ul"></div>`;
for(const x of u){const p=document.createElement('p');if(x.photo?.startsWith('data:image/')){const m=new Image();m.src=x.photo;m.className='av';m.alt='';p.append(m)}p.append(` ${x.name}, ${x.visits||0} visits${on(x)?' 🟢':''}`);$('ul').append(p)}};
const off=F.onSnapshot(F.collection(F.getFirestore(app),'users'),s=>{u=s.docs.map(d=>d.data());draw()},()=>{if($('stats'))$('stats').textContent='Access refused. Check the database rules.'}),t=setInterval(draw,30000);
stop=()=>{off();clearInterval(t);A.signOut(da)}}catch{$('stats').textContent='Wrong password, or the developer account is not set up.'}}}
function route(){const[h,i]=(location.hash.slice(1)||'home').split('/');$('nav').hidden=true;endDev();scrollTo(0,0);
if(h=='place'&&R[i])detail(+i);else if(h=='places')browse('States and provinces');else if(h=='plan')plan(R[i]?i:null);else if(h=='saved')saved();else if(h=='policy')policy();else if(h=='dev')dev();else if(h=='profile')profile();else browse('Where to next?',true)}
function profile(){endDev();$('app').hidden=true;$('prof').hidden=false;$('un').value=me?.name||''}
const shrink=async f=>{const b=await createImageBitmap(f),c=document.createElement('canvas'),s=Math.min(b.width,b.height);c.width=c.height=96;c.getContext('2d').drawImage(b,(b.width-s)/2,(b.height-s)/2,s,s,0,0,96,96);return c.toDataURL('image/jpeg',.7)};
function enter(){$('gate').hidden=$('prof').hidden=true;$('app').hidden=false;clearInterval(beat);const ping=()=>document.hidden||F.updateDoc(F.doc(db,'users',auth.currentUser.uid),{seen:F.serverTimestamp()});beat=setInterval(ping,60000);route()}
$('menu').onclick=()=>$('nav').hidden=!$('nav').hidden;
view.onclick=e=>{const c=e.target.closest('[data-go]');if(c&&!e.target.closest('a'))location.hash='place/'+c.dataset.go};
if(!config.apiKey){$('msg').textContent='Login is not set up yet. Add your Firebase details to config.js.';$('login').hidden=true}else{
const app=initializeApp(config);auth=A.getAuth(app);db=F.getFirestore(app);
$('login').onclick=()=>A.signInWithPopup(auth,new A.GoogleAuthProvider().setCustomParameters({prompt:'select_account'})).catch(()=>$('msg').textContent='Sign-in failed. Open this site in Chrome and try again.');
$('prof').onsubmit=async e=>{e.preventDefault();const name=$('un').value.trim();if(!name)return;const f=$('pic').files[0],data={name,photo:f?await shrink(f):me?.photo||'',visits:me?.visits||1,seen:F.serverTimestamp()};try{await F.setDoc(F.doc(db,'users',auth.currentUser.uid),data)}catch{return alert('Could not save your profile. Check your internet and try again.')}me=data;history.replaceState(null,'','#home');enter()};
A.onAuthStateChanged(auth,async u=>{clearInterval(beat);endDev();me=null;$('app').hidden=$('prof').hidden=true;$('gate').hidden=!!u;if(!u)return;try{const ref=F.doc(db,'users',u.uid),d=await F.getDoc(ref);if(!d.exists())return profile();me=d.data();me.visits++;await F.updateDoc(ref,{visits:me.visits,seen:F.serverTimestamp()});enter()}catch{$('gate').hidden=false;$('msg').textContent='Could not load your profile. Check the Firebase setup.'}});
addEventListener('visibilitychange',()=>me&&!document.hidden&&F.updateDoc(F.doc(db,'users',auth.currentUser.uid),{seen:F.serverTimestamp()}));
addEventListener('hashchange',()=>me&&enter())}
