
// region|place|lat|lon|icon|language|best months|typical temp °C|more places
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
Puducherry|Promenade Beach|11.93|79.84|w|Tamil, French|Nov–Feb|22 to 37|Auroville`;
const R=RAW.split('\n').map((l,i)=>{const x=l.split('|');return{n:x[0],s:x[1],y:+x[2],x:+x[3],i:x[4],l:x[5],b:x[6],w:x[7],more:x[8],np:i<7}});
const I={m:'M3 35L16 10l6 10 4-6 11 21z',t:'M8 36h24M11 36V22h18v14M9 22l11-9 11 9M20 13V5M17 36v-8h6v8',w:'M4 18q4-5 8 0t8 0 8 0 8 0M4 27q4-5 8 0t8 0 8 0 8 0',f:'M20 4L9 20h5L7 30h26l-7-10h5zM20 30v7',o:'M5 36h30M9 36V17h22v19M9 17q11-18 22 0M17 36V26q3-5 6 0v10'};
const logo=r=>`<div class="logo" data-p="${R.indexOf(r)}"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="${I[r.i]}"/></svg><div><b>${r.n}</b><br>${r.s}</div></div>`;
const $=id=>document.getElementById(id),pt=r=>[(r.x-68)*10+5,(36-r.y)*10+8];
for(const e of [a,b])e.innerHTML=(e==a?['India']:['India','Nepal']).map(c=>[c,c=='Nepal'?0:1]).map(([c,k])=>`<optgroup label="${c}">`+R.map((r,i)=>r.np==!k?`<option value="${i}">${r.n}</option>`:'').join('')+'</optgroup>').join('');
$('a').value=38;$('b').value=2;
try{const s=JSON.parse(localStorage.getItem('dev'));if(s){lvl.value=s[0];fx.value=s[1]}}catch(e){}
function draw(){const A=R[$('a').value],B=R[$('b').value],rad=Math.PI/180;
const h=Math.sin((B.y-A.y)*rad/2)**2+Math.cos(A.y*rad)*Math.cos(B.y*rad)*Math.sin((B.x-A.x)*rad/2)**2,km=12742*Math.asin(Math.sqrt(h));
const air=$('m').value=='air'||/Andaman|Lakshadweep/.test(A.n+B.n)&&A!=B,days=Math.max(1,+d.value||1),n=Math.max(1,+p.value||1),k=(+lvl.value||100)/100,rate=+fx.value||90,T=+t.value;
const fare=km<1?0:(air?3000+km*5:km*1.3*[1.5,3,7][T])*n*k,hotel=[1000,3000,10000][T]*(days-1)*Math.ceil(n/2)*k,food=[500,1200,3000][T]*days*n*k,total=fare+hotel+food;
const money=v=>`₹${Math.round(v).toLocaleString('en-IN')} · NPR ${Math.round(v*1.6).toLocaleString('en-IN')} · US$${Math.round(v/rate).toLocaleString('en-US')}`;
$('out').innerHTML=`<div class="big">${Math.round(km).toLocaleString()} km straight line</div><dl><dt>Total estimate, one way</dt><dd><b>${money(total)}</b></dd><dt>Travel</dt><dd>${money(fare)}</dd><dt>Hotels (${days-1} nights, 2 per room)</dt><dd>${money(hotel)}</dd><dt>Food (${days} days)</dt><dd>${money(food)}</dd></dl><label>Excludes visas, permits, entry tickets and local transport. Flight figures assume a route exists.</label>`;
const visa=B.np?'Indian citizens need no visa. Most other foreigners can get one on arrival: about US$30 (15 days), US$50 (30 days) or US$125 (90 days).':'No visa is needed for Indian citizens travelling within India. Some areas need permits. Foreign visitors need an Indian visa, with fees by nationality.';
const risk={Manipur:'Unrest has affected parts of the state. Check current advisories before going.','Jammu and Kashmir':'Security conditions vary by area. Check current advisories.'}[B.n]||(B.w.startsWith('-')?'Cold or high altitude possible. Plan time to acclimatise where high.':'Take normal travel care and check current advisories and weather.');
$('info').innerHTML=logo(B)+`<dl>`+[['Visa',visa],['Currency',B.np?'Nepalese rupee. ₹1 = NPR 1.6':`Indian rupee. US$1 ≈ ₹${rate} (assumed)`],['Weather (typical yearly range, not live)',B.w+' °C'],['Best months',B.b],['Hotel per night','₹1,000 budget, ₹3,000 mid-range, ₹10,000 luxury'],['Food per person per day','₹500 to ₹3,000'],['Languages',B.l],['Places to visit',B.s+', '+B.more],['Safety',risk]].map(x=>`<dt>${x[0]}</dt><dd>${x[1]}</dd>`).join('')+'</dl>';
const P=pt(A),Q=pt(B);map.innerHTML=`<line x1="${P[0]}" y1="${P[1]}" x2="${Q[0]}" y2="${Q[1]}" stroke="var(--acc)" stroke-width="2"/>`+R.map((r,i)=>{const[x,y]=pt(r),s=r==A||r==B;return`<circle data-i="${i}" cx="${x}" cy="${y}" r="${s?6:3.5}" fill="var(${s?'--acc':'--mute'})"><title>${r.n}</title></circle>`}).join('')}
all.innerHTML=R.map((r,i)=>`<button data-i="${i}" style="text-align:left">${logo(r)}</button>`).join('');
const pick=e=>{const c=e.target.closest('[data-i]');if(c){$('b').value=c.dataset.i;draw();show('plan');$('info').scrollIntoView()}};map.onclick=all.onclick=pick;
document.querySelector('main').addEventListener('change',()=>{try{localStorage.setItem('dev',JSON.stringify([lvl.value,fx.value]))}catch(e){}draw()});
go.onclick=draw;devb.onclick=()=>dev.hidden=!dev.hidden;guest.onclick=()=>{dev.hidden=true;who.textContent='Welcome, guest.'};
draw();
function show(v){document.querySelectorAll('[data-v]').forEach(e=>e.hidden=e.dataset.v!=v||e.id=='dev');document.querySelectorAll('[data-go]').forEach(e=>e.setAttribute('aria-pressed',e.dataset.go==v))}
document.querySelector('nav').onclick=e=>{if(e.target.dataset.go)show(e.target.dataset.go)};
let cur=32;function feature(){const r=R[cur],c=['#8a2352,#c4561c','#0d5c63,#2a7f4f','#3b2f7d,#1668a8'][cur%3];$('hero').style.background=`linear-gradient(135deg,${c})`;$('hero').innerHTML=`<div>Discover somewhere wonderful</div><svg viewBox="0 0 40 40" aria-hidden="true"><path d="${I[r.i]}"/></svg><h2>${r.s}</h2><div>${r.n} · Best in ${r.b}</div>`}
function shuffle(){cur=(cur+1+Math.floor(Math.random()*(R.length-1)))%R.length;feature()}
const WIKI={2:'Pashupatinath Temple',7:'Venkateswara Temple, Tirumala',9:'Kaziranga National Park',15:'Hidimba Devi Temple',18:'Kerala backwaters',23:'Reiek',24:'Hornbill Festival',36:'Rock Garden of Chandigarh',40:'Ladakh Pangong Tso',41:'Agatti Island',42:'Pondicherry'};
WIKI[40]='Pangong Tso';
const cache={};
function wiki(i){return cache[i]||(cache[i]=fetch('https://en.wikipedia.org/api/rest_v1/page/summary/'+encodeURIComponent(WIKI[i]||R[i].s)).then(r=>r.json()).then(j=>j.thumbnail&&{src:j.thumbnail.source,page:j.content_urls.desktop.page}).catch(()=>null))}
function img(p,i){const e=new Image();e.src=p.src;e.alt=R[i].s;e.loading='lazy';return e}
function photos(){document.querySelectorAll('.logo[data-p]').forEach(async el=>{const i=+el.dataset.p,p=await wiki(i),s=el.querySelector('svg');if(p&&s)s.replaceWith(img(p,i))})}
const base=feature;feature=async function(){base();const i=cur,p=await wiki(i),s=$('hero').querySelector('svg');if(p&&i==cur&&s){s.replaceWith(img(p,i));$('hero').insertAdjacentHTML('beforeend',`<p><a href="${p.page}">Photo source and credit</a></p>`)}};
const od=draw;draw=function(){od();photos()};go.onclick=draw;
const page=document.body.dataset.page,q=new URLSearchParams(location.search).get('to');
if(q!==null&&R[q])$('b').value=q;
next.onclick=shuffle;visit.onclick=()=>location.href='plan.html?to='+cur;
if(page=='places')all.onclick=e=>{const c=e.target.closest('[data-i]');if(c)location.href='plan.html?to='+c.dataset.i};
draw();feature();show(page);if(page=='home')setInterval(shuffle,6000);
