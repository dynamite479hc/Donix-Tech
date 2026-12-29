const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const say=t=>$('msg').textContent=t;
let db;
if(CONFIG.url)db=supabase.createClient(CONFIG.url,CONFIG.key);else say('Add your Supabase URL and anon key to config.js.');
const opts=(list,v)=>list.map(o=>`<option ${o===v?'selected':''}>${o}</option>`).join('');
async function orders(){const{data,error}=await db.from('orders').select('*,order_items(*)').order('created_at',{ascending:false}).limit(100);
if(error)return say(error.message);
$('view').innerHTML=data.map(o=>`<div class="card" data-order="${o.id}"><b>#${o.id} ${esc(o.customer_name)}</b> · ${esc(o.location)} · ${new Date(o.created_at).toLocaleString()}${o.bulk?' · BULK QUOTE':''}
<p>${o.order_items.map(i=>`${i.qty} × ${esc(i.name)}`).join('<br>')}</p><div class="row"><b>$${Number(o.total).toFixed(2)}</b><span>Ref: ${esc(o.payment_ref)||'none'}</span>
<select data-f="status" aria-label="Order status">${opts(['new','confirmed','ready','completed','cancelled'],o.status)}</select><select data-f="payment_status" aria-label="Payment status">${opts(['unpaid','to verify','paid'],o.payment_status)}</select></div></div>`).join('')||'<p>No orders yet.</p>'}
const row=p=>`<form class="card row" data-id="${esc(p.id)}"><input name="name" required value="${esc(p.name)}" placeholder="Name"><input name="price" type="number" step="0.01" min="0" required value="${esc(p.price)}" placeholder="Price"><input name="stock" type="number" min="0" value="${esc(p.stock)}" placeholder="Stock"><input name="category" required value="${esc(p.category)}" placeholder="Category"><input name="image_url" value="${esc(p.image_url)}" placeholder="Image path or URL"><label><input type="checkbox" name="active" ${p.active!==false?'checked':''}> Visible</label><button>${p.id?'Save':'Add product'}</button></form>`;
async function products(){const{data,error}=await db.from('products').select('*').order('name');
if(error)return say(error.message);$('view').innerHTML='<h3>New product</h3>'+row({})+'<h3>Products</h3>'+data.map(row).join('')}
async function start(){const{data}=await db.auth.getSession();if(!data.session)return;
const{data:ok}=await db.rpc('is_admin');
if(!ok){await db.auth.signOut();return say('This account is not an admin.')}
$('login').hidden=true;$('panel').hidden=false;say('');orders()}
$('login').onsubmit=async e=>{e.preventDefault();if(!db)return;const f=new FormData(e.target);
const{error}=await db.auth.signInWithPassword({email:f.get('email'),password:f.get('password')});error?say(error.message):start()};
$('tOrders').onclick=orders;$('tProducts').onclick=products;
$('out').onclick=async()=>{await db.auth.signOut();location.reload()};
$('view').onchange=async e=>{const k=e.target.dataset.f;if(!k)return;
const{error}=await db.from('orders').update({[k]:e.target.value}).eq('id',e.target.closest('[data-order]').dataset.order);say(error?error.message:'Saved.')};
$('view').onsubmit=async e=>{e.preventDefault();const f=new FormData(e.target),id=e.target.dataset.id;
const p={name:f.get('name'),price:+f.get('price'),stock:f.get('stock')===''?null:+f.get('stock'),category:f.get('category'),image_url:f.get('image_url'),active:f.has('active')};
const{error}=id?await db.from('products').update(p).eq('id',id):await db.from('products').insert({...p,id:p.name.toLowerCase().replace(/[^a-z0-9]+/g,'-')});
if(error)return say(error.message);say('Saved.');if(!id)products()};
if(db)start();
