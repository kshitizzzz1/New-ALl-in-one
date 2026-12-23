'use strict';
const $ = (selector, root=document) => root.querySelector(selector);
const $$ = (selector, root=document) => [...root.querySelectorAll(selector)];
const money = n => new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(n);
const today = () => { const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-'); };
const dayAfter = value => {const d=new Date(value+'T12:00:00');d.setDate(d.getDate()+1);return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')};
const uid = prefix => prefix+'-'+Math.random().toString(36).slice(2,8).toUpperCase();
function setStatus(id, text){const node=$(id);node.textContent=text;}
function bindFilters(container,callback){let selected='All';$(container).addEventListener('click',e=>{const button=e.target.closest('button[data-filter]');if(!button)return;selected=button.dataset.filter;$$('button[data-filter]',$(container)).forEach(b=>b.setAttribute('aria-pressed',String(b===button)));callback(selected);});return ()=>selected;}
function setupCart({items,container,total,count,checkout,status,prefix}){
  const bag=new Map();
  function add(id){if(!items.some(item=>item.id===id))return;bag.set(id,(bag.get(id)||0)+1);render();}
  function change(id,delta){const qty=(bag.get(id)||0)+delta;if(qty>0)bag.set(id,qty);else bag.delete(id);render();}
  function render(){let subtotal=0,units=0;const el=$(container);el.replaceChildren();
    for(const [id,qty] of bag){const item=items.find(x=>x.id===id);subtotal+=item.price*qty;units+=qty;const row=document.createElement('div');row.className='cart-item';const info=document.createElement('div');const name=document.createElement('strong');name.textContent=item.name;const detail=document.createElement('p');detail.textContent=money(item.price*qty);info.append(name,detail);const controls=document.createElement('div');controls.className='qty';
      for(const delta of [-1,1]){const button=document.createElement('button');button.type='button';button.textContent=delta<0?'−':'+';button.setAttribute('aria-label',(delta<0?'Decrease ':'Increase ')+item.name+' quantity');button.addEventListener('click',()=>change(id,delta));if(delta<0){controls.append(button);const span=document.createElement('span');span.textContent=qty;controls.append(span);}else controls.append(button);}row.append(info,controls);el.append(row);}
    if(!units){const empty=document.createElement('p');empty.className='empty';empty.textContent='Your bag is empty.';el.append(empty);}
    $(total).textContent=money(subtotal);$(count).textContent=units;$(checkout).disabled=!units;}
  $(checkout).addEventListener('click',()=>{if(!bag.size)return;setStatus(status,'Demo order '+uid(prefix)+' created. No payment was collected and no real order was placed.');bag.clear();render();});render();return {add};
}
$$('input[type=date]').forEach(node=>{if(!node.min)node.min=today();});
