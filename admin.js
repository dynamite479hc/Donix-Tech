const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const say=t=>$('msg').textContent=t,money=n=>'$'+Number(n).toFixed(2);
const TABS=['Dashboard','Orders','Products','Customers','Marketing','Online Store','Analytics'];
let db,tab='Products',P=[],O=[],cat='All products',term='',sort='name';
const now=new Date(),h=now.getHours();
$('date').textContent=now.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'short',year:'numeric'});
$('greet').textContent=`Good ${h<12?'Morning':h<17?'Afternoon':'Evening'},`;
if(CONFIG.url)db=supabase.createClient(CONFIG.url,CONFIG.key);else say('Add your Supabase URL and anon key to config.js.');
const live=()=>O.filter(o=>o.status!=='cancelled');
function sold(){const s={};live().forEach(o=>o.order_items.forEach(i=>s[i.product_id]=(s[i.product_id]||0)+i.qty));return s}
const opts=(l,v)=>l.map(o=>`<option ${o===v?'selected':''}>${o}</option>`).join('');
const stat=(n,t)=>`<div class="card"><b class="big">${n}</b>${t}</div>`;
const head=(t,s,x='')=>`<div class="bar"><div><h2>${t}</h2><small>${s}</small></div>${x}</div>`;
async function load(){const a=await db.from('products').select('*'),b=await db.from('orders').select('*,order_items(*)').order('created_at',{ascending:false}).limit(1000);
if(a.error||b.error)return say((a.error||b.error).message);P=a.data;O=b.data;draw()}
function grid(){const s=sold();const r=P.filter(p=>(cat==='All products'||p.category===cat)&&p.name.toLowerCase().includes(term))
.sort((a,b)=>sort==='name'?a.name.localeCompare(b.name):sort==='price'?a.price-b.price:sort==='stock'?(a.stock??1e9)-(b.stock??1e9):(s[b.id]||0)-(s[a.id]||0));
$('grid').innerHTML=r.map(p=>`<button class="card" data-id="${esc(p.id)}"><img src="${esc(p.image_url)}" alt=""><b>${esc(p.name)}</b><span class="price">${money(p.price)}</span><small>Stock: ${p.stock??'not set'} · Sold: ${s[p.id]||0}${p.active?'':' · Hidden'}</small></button>`).join('')||'<p>No products found.</p>'}
const views={
Dashboard:()=>head('Dashboard','Today at a glance')+`<div class="grid">${stat(O.filter(o=>o.status==='new').length,'New orders')}${stat(O.filter(o=>o.payment_status==='to verify').length,'Payments to verify')}${stat(money(live().filter(o=>o.payment_status==='paid').reduce((t,o)=>t+Number(o.total),0)),'Paid sales')}${stat(P.filter(p=>p.stock!=null&&p.stock<5).length,'Low stock items')}</div>`,
Orders:()=>head('Orders',O.length+' orders')+(O.map(o=>`<div class="card" data-order="${o.id}" style="margin-bottom:10px"><b>#${o.id} ${esc(o.customer_name)}</b> · ${esc(o.location)} · ${new Date(o.created_at).toLocaleString()}${o.bulk?' · BULK QUOTE':''}<p>${o.order_items.map(i=>`${i.qty} × ${esc(i.name)}`).join('<br>')}</p><div class="bar" style="margin:8px 0 0;justify-content:flex-start"><b>${money(o.total)}</b><span>Ref: ${esc(o.payment_ref)||'none'}</span><select data-f="status" aria-label="Order status">${opts(['new','confirmed','ready','completed','cancelled'],o.status)}</select><select data-f="payment_status" aria-label="Payment status">${opts(['unpaid','to verify','paid'],o.payment_status)}</select></div></div>`).join('')||'<p>No orders yet.</p>'),
Products:()=>head('Products',P.length+' products',`<div class="bar" style="margin:0"><input id="find" type="search" placeholder="Search products…" value="${esc(term)}"><button class="primary" id="add">+ Add Product</button></div>`)+`<div class="bar"><div class="pills">${['All products',...new Set(P.map(p=>p.category))].map(c=>`<button data-cat="${esc(c)}" aria-pressed="${c===cat}">${esc(c)}</button>`).join('')}</div><select id="sort" aria-label="Sort by">${[['name','Name'],['price','Price'],['stock','Low stock'],['sold','Best selling']].map(([v,t])=>`<option value="${v}" ${v===sort?'selected':''}>Sort: ${t}</option>`).join('')}</select></div><div class="grid" id="grid"></div>`,
Customers:()=>{const c={};O.forEach(o=>{const k=o.customer_name+' · '+o.location;c[k]??={n:0,t:0};c[k].n++;if(o.status!=='cancelled')c[k].t+=Number(o.total)});return head('Customers','From saved orders')+`<div class="grid">${Object.entries(c).map(([k,v])=>`<div class="card"><b>${esc(k)}</b><br><small>${v.n} order(s) · ${money(v.t)}</small></div>`).join('')||'<p>No customers yet.</p>'}</div>`},
Marketing:()=>head('Marketing','Offers and news tools are coming soon'),
'Online Store':()=>head('Online Store','See what customers see')+'<a href="index.html#store" target="_blank">Open the store →</a>',
Analytics:()=>{const s=sold();return head('Analytics','Best sellers')+`<div class="grid">${Object.entries(s).sort((a,b)=>b[1]-a[1]).slice(0,10).map(([id,n])=>stat(n,esc(P.find(p=>p.id===id)?.name||id))).join('')||'<p>No sales yet.</p>'}</div>`}};
function draw(){$('nav').innerHTML=TABS.map(t=>`<button data-tab="${t}" ${t===tab?'aria-current="page"':''}>${t}</button>`).join('');$('view').innerHTML=views[tab]();if(tab==='Products')grid()}
function edit(p={}){const f=(n,l,x='')=>`<label>${l}<br><input name="${n}" value="${esc(p[n])}" ${x} style="width:100%"></label>`;
$('box').innerHTML=`<form data-id="${esc(p.id)}"><h3>${p.id?'Edit':'Add'} product</h3>${f('name','Name','required')}${f('price','Price','type="number" step="0.01" min="0" required')}${f('stock','Stock','type="number" min="0"')}${f('category','Category','required')}${f('image_url','Image path or URL')}<label><input type="checkbox" name="active" ${p.active!==false?'checked':''}> Visible in store</label><p role="alert"></p><button class="primary">Save</button><button type="button" id="cancel">Cancel</button></form>`;$('box').showModal()}
async function start(){const{data}=await db.auth.getSession();if(!data.session)return;
const{data:ok}=await db.rpc('is_admin');if(!ok){await db.auth.signOut();return say('This account is not an admin.')}
$('login').hidden=true;$('view').hidden=$('nav').hidden=$('who').hidden=false;say('');load()}
$('login').onsubmit=async e=>{e.preventDefault();if(!db)return;const f=new FormData(e.target);const{error}=await db.auth.signInWithPassword({email:f.get('email'),password:f.get('password')});error?say(error.message):start()};
$('out').onclick=async()=>{await db.auth.signOut();location.reload()};
$('nav').onclick=e=>{if(e.target.dataset.tab){tab=e.target.dataset.tab;say('');load()}};
$('view').onclick=e=>{const c=e.target.closest('[data-cat]'),card=e.target.closest('button[data-id]');if(c){cat=c.dataset.cat;draw()}else if(card)edit(P.find(p=>p.id===card.dataset.id));else if(e.target.id==='add')edit()};
$('view').oninput=e=>{if(e.target.id==='find'){term=e.target.value.toLowerCase();grid()}};
$('view').onchange=async e=>{if(e.target.id==='sort'){sort=e.target.value;return grid()}const k=e.target.dataset.f;if(!k)return;
const id=e.target.closest('[data-order]').dataset.order,{error}=await db.from('orders').update({[k]:e.target.value}).eq('id',id);if(!error)O.find(o=>o.id==id)[k]=e.target.value;say(error?error.message:'Saved.')};
$('box').onclick=e=>{if(e.target.id==='cancel')$('box').close()};
$('box').onsubmit=async e=>{e.preventDefault();const f=new FormData(e.target),id=e.target.dataset.id;
const p={name:f.get('name'),price:+f.get('price'),stock:f.get('stock')===''?null:+f.get('stock'),category:f.get('category'),image_url:f.get('image_url'),active:f.has('active')};
const{error}=id?await db.from('products').update(p).eq('id',id):await db.from('products').insert({...p,id:p.name.toLowerCase().replace(/[^a-z0-9]+/g,'-')});
if(error)return e.target.querySelector('[role=alert]').textContent=error.message;$('box').close();load()};
if(db)start();
