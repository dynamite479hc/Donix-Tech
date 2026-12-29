/* DONIX floating checkout and chat tabs. Needs store.js loaded first. */
document.head.insertAdjacentHTML('beforeend',`<style>
.fab{position:fixed;bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:20;border:0;border-radius:30px;padding:13px 18px;font:600 14px Inter,sans-serif;color:#fff;cursor:pointer;box-shadow:0 8px 24px #0d172b55}
#fcart{right:16px;background:var(--red)}#fchat{left:16px;background:#12803c}
.pop{position:fixed;bottom:calc(76px + env(safe-area-inset-bottom,0px));z-index:21;width:min(380px,calc(100vw - 24px));max-height:min(560px,calc(100% - 160px));overflow:auto;background:#f6f7f9;border:1px solid var(--line);border-radius:18px;box-shadow:0 18px 50px #0d172b55;padding:14px}
.pop[hidden]{display:none}#pcart{right:12px}#pchat{left:12px}.pop h2{font-size:20px;margin:0 36px 12px 0}.pop .order{margin-top:12px;padding:14px}.pop .rows{padding:4px 10px}
.x{float:right;border:0;background:none;font-size:22px;cursor:pointer}
.qs{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0}.qs button{border:1px solid var(--line);border-radius:20px;background:#fff;padding:7px 11px;cursor:pointer;font:13px Inter,sans-serif}
#pchat textarea,#pchat select{width:100%;padding:9px;border:1px solid var(--line);border-radius:10px;font:inherit;margin-bottom:8px}
#pchat .send{width:100%;border:0;border-radius:20px;background:#12803c;color:#fff;padding:10px;font-weight:600;cursor:pointer}
footer{padding-bottom:130px}.psalm{bottom:78px}
</style>`);
document.body.insertAdjacentHTML('beforeend',`<button class="fab" id="fchat" aria-controls="pchat">💬 Chat</button><button class="fab" id="fcart" aria-controls="pcart"></button>
<div class="pop" id="pcart" role="dialog" aria-label="Checkout" hidden><button class="x" aria-label="Close">×</button><div></div></div>
<div class="pop" id="pchat" role="dialog" aria-label="Chat with DONIX" hidden><button class="x" aria-label="Close">×</button><h2>Chat with us</h2><p>Pick a question or type your own. The chat continues on WhatsApp.</p>
<div class="qs">${['Is this item in stock?','I need a bulk quotation','How does delivery work?','Help me choose a kit'].map(t=>`<button type="button">${t}</button>`).join('')}</div>
<textarea id="msg" rows="3" placeholder="Your message" aria-label="Your message"></textarea><select id="line" aria-label="WhatsApp line">${WA.map(n=>`<option value="${n}">+${n}</option>`).join('')}</select><button class="send">Send on WhatsApp</button></div>`);
const $=id=>document.getElementById(id),pc=$('pcart'),ph=$('pchat');
function tab(){const n=lines().reduce((t,l)=>t+l.n,0);$('fcart').textContent=n?`🛒 Checkout (${n}) · ${money(total())}`:'🛒 Cart';$('fcart').hidden=location.hash==='#cart'}
function fill(){const body=pc.lastElementChild,f=body.querySelector('#order');body.innerHTML=pages.cart();if(f)body.querySelector('#order')?.replaceWith(f)}
function close(){pc.hidden=ph.hidden=true;pc.lastElementChild.innerHTML=''}
const baseSetQty=setQty;
setQty=(id,n)=>{baseSetQty(id,n);setTimeout(()=>{tab();if(!pc.hidden)fill();document.querySelectorAll('#app .ctl').forEach(w=>w.innerHTML=ctl(w.dataset.id))})};
$('fcart').onclick=()=>{const open=pc.hidden;close();if(open){pc.hidden=false;fill()}};
$('fchat').onclick=()=>{const open=ph.hidden;close();ph.hidden=!open};
document.querySelectorAll('.pop .x').forEach(b=>b.onclick=close);
ph.querySelectorAll('.qs button').forEach(b=>b.onclick=()=>{$('msg').value=b.textContent;$('msg').focus()});
ph.querySelector('.send').onclick=()=>window.open(`https://wa.me/${$('line').value}?text=${encodeURIComponent($('msg').value.trim()||'Hi DONIX, I have a question.')}`,'_blank','noopener');
addEventListener('keydown',e=>{if(e.key==='Escape')close()});
addEventListener('hashchange',()=>{close();tab()});
tab();
