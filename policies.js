/* DONIX Privacy, Shipping and Returns pages. Load after the main script. */
(()=>{
const contact=`<h3>Contact us</h3><p><a href="https://wa.me/263780152713" target="_blank" rel="noopener">WhatsApp +263 78 015 2713</a><br><a href="mailto:donixtech@gmail.com">donixtech@gmail.com</a></p>`;
const page=(title,parts)=>()=>`<div class="box policy"><h2>${title}</h2><p>Last updated: 29 December 2026</p>${parts.map(([h,t])=>`<h3>${h}</h3><p>${t}</p>`).join('')}${contact}</div>`;
pages.privacy=page('Privacy Policy',[
['What we collect','When you order or message us: your name, phone number, town or delivery details, what you want to buy and any payment reference you give.'],
['How we use it','To confirm and deliver your order, check payment, answer questions and keep the records the law requires. We do not sell your information.'],
['Where it goes','Your order is saved in our database and sent to us through WhatsApp. Order and chat messages are handled under WhatsApp’s own terms. Your cart is saved in your browser. Our site uses service providers for hosting (Vercel), the product database (Supabase) and fonts (Google), which may receive technical details such as your IP address. Delivery details are shared with whoever delivers your order.'],
['How long we keep it','Only as long as needed for your order, warranty and legal records.'],
['Your rights','You may ask to see, correct or delete your information, or object to how we use it, including under Zimbabwe’s Cyber and Data Protection Act.']]);
pages.shipping=page('Shipping',[
['Ordering','Send your order from the cart. We confirm stock, price and delivery with you on WhatsApp before you pay.'],
['Delivery and collection','Tell us your town and whether you want delivery or collection. We will give you the available options.'],
['Cost and timing','Cart totals do not include delivery. We tell you the delivery fee and expected date before you pay.'],
['Outside Zimbabwe','Ask us first. We only ship where we can confirm delivery and payment.'],
['When it arrives','Check your parcel and tell us as soon as possible about damaged or missing items.']]);
pages.returns=page('Returns and Refunds',[
['Change of mind','For online orders you may cancel within 7 days of receiving your goods. Send them back unused and complete, in their packaging where possible. You pay the cost of returning them.'],
['Faulty goods','Within 6 months of delivery, you may return goods that are defective or not of the required quality. You can choose a repair, replacement or refund, and we cover the return cost.'],
['How to return','Message us first with your name, order details and the problem, with photos if you can. Keep your proof of payment.'],
['Your legal rights','Nothing here limits your rights under the Consumer Protection Act [Chapter 14:44].']]);
document.head.insertAdjacentHTML('beforeend','<style>.policy{padding:24px;margin-top:24px;max-width:760px}.policy h2{margin:0}.policy h3{margin:20px 0 4px;font-size:16px}</style>');
if(['#privacy','#shipping','#returns'].includes(location.hash))show();
})();
