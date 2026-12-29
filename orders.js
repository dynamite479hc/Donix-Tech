/* Saves each order in Supabase, then opens WhatsApp. Load after store.js. */
document.addEventListener('submit',async e=>{
if(e.target.id!=='order'||!SUPABASE_URL)return;
e.preventDefault();e.stopImmediatePropagation();
const form=e.target,f=new FormData(form),button=form.querySelector('button'),items=lines(),sum=total();
const tab=window.open('','_blank');if(tab)tab.opener=null;
button.disabled=true;let number=null;
try{const r=await fetch(SUPABASE_URL+'/rest/v1/rpc/place_order',{method:'POST',headers:{apikey:SUPABASE_ANON_KEY,'Content-Type':'application/json'},
body:JSON.stringify({p_name:f.get('who'),p_location:f.get('where'),p_ref:f.get('ref'),p_bulk:!!f.get('bulk'),p_items:items.map(l=>({id:l.p.id,qty:l.n}))})});
if(r.ok)number=await r.json()}catch(err){}
const msg=[(f.get('bulk')?'DONIX bulk quotation request':'DONIX order')+(number?' #'+number:''),...items.map(({p,n})=>`${n} x ${p.name} = ${money(p.price*n)}`),'Total: '+money(sum),'Name: '+f.get('who'),'Location: '+f.get('where'),f.get('ref')?'Payment ref: '+f.get('ref'):''].filter(Boolean).join('\n');
const url=`https://wa.me/${f.get('to')}?text=${encodeURIComponent(msg)}`;
button.disabled=false;
if(number)items.forEach(l=>setQty(l.p.id,0));
if(tab)tab.location=url;else location.href=url;
},true);
