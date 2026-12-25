document.addEventListener('DOMContentLoaded',()=>{
const wa='201031031394';
const $=id=>document.getElementById(id);
const fmt=new Intl.NumberFormat('ar-EG-u-nu-latn',{maximumFractionDigits:2});
const nums=['chickCount','birdAge','feedPerBird','mortalityRate'];
function estimate(){
 const n=Number($('chickCount').value), per=Number($('feedPerBird').value), mortality=Number($('mortalityRate').value), age=Number($('birdAge').value);
 const valid=Number.isFinite(n)&&n>0&&n<=10000000&&Number.isInteger(n)&&per>0&&per<=100&&mortality>=0&&mortality<100&&age>=1&&age<=365;
 if(!valid){$('feedOutput').textContent='راجع المدخلات';$('weightOutput').textContent='—';return null;}
 const remaining=Math.round(n*(1-mortality/100));
 const tons=n*per/1000;
 $('feedOutput').textContent=fmt.format(tons)+' طن';
 $('weightOutput').textContent=fmt.format(remaining)+' طائر';
 return {n,per,mortality,age,remaining,tons,type:$('rearingType').selectedOptions[0].textContent};
}
[...nums,'rearingType'].forEach(id=>$(id).addEventListener('input',estimate));estimate();
$('calcQuoteBtn').addEventListener('click',()=>{
 const c=estimate();if(!c){$('chickCount').focus();return;}
 $('notes').value=`استفسار عن أعلاف ${c.type}، عدد ${c.n} طائر، عمر ${c.age} يوم، استهلاك تقديري ${c.per} كجم/طائر، هالك ${c.mortality}%، كمية علف تقديرية ${c.tons.toFixed(2)} طن.`;
 document.querySelector('input[name="interest"][value="feed"]').checked=true;
 $('contact').scrollIntoView({behavior:'smooth',block:'start'});
});
let filter='all';
function applyCatalog(){const q=$('catalogSearch').value.trim().toLocaleLowerCase('ar');let shown=0;
 document.querySelectorAll('.zad-product').forEach(el=>{const ok=(filter==='all'||el.dataset.category===filter)&&el.textContent.toLocaleLowerCase('ar').includes(q);el.hidden=!ok;if(ok)shown++;});
 $('catalogEmpty').classList.toggle('hidden',shown>0);
}
document.querySelectorAll('.zad-filter').forEach(b=>b.addEventListener('click',()=>{filter=b.dataset.filter;document.querySelectorAll('.zad-filter').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));applyCatalog();}));
$('catalogSearch').addEventListener('input',applyCatalog);
document.querySelectorAll('[data-product]').forEach(a=>a.addEventListener('click',()=>{const item=a.dataset.product;$('notes').value='أرغب في معرفة الأسعار والتوافر للفئة: '+item;const category=a.closest('.zad-product').dataset.category;const sector={vet:'veterinary',feed:'feed',chicks:'chicks',supplies:'supplies'}[category];document.querySelectorAll('input[name="interest"]').forEach(x=>x.checked=x.value===sector);}));
$('leadForm').addEventListener('submit',e=>{
 e.preventDefault();const form=$('leadForm');if(!form.reportValidity())return;
 const name=$('clientName').value.trim(),phone=$('clientPhone').value.trim(),province=$('province').selectedOptions[0].textContent;
 if(name.length<2){$('clientName').setCustomValidity('يرجى إدخال الاسم');form.reportValidity();$('clientName').setCustomValidity('');return;}
 if(!/^(?:\+?20|0)?1[0125][0-9]{8}$/.test(phone.replace(/[\s-]/g,''))){$('clientPhone').setCustomValidity('أدخل رقم موبايل مصري صحيح');form.reportValidity();$('clientPhone').setCustomValidity('');return;}
 const interests=[...document.querySelectorAll('input[name="interest"]:checked')].map(x=>x.nextElementSibling.textContent.trim());
 const msg=['طلب عرض أسعار — شركة زاد','الاسم/المزرعة: '+name,'الهاتف: '+phone,'المحافظة: '+province,'القطاع: '+(interests.join('، ')||'استفسار عام'),'التفاصيل: '+($('notes').value.trim()||'لا توجد')].join('\n');
 const url='https://wa.me/'+wa+'?text='+encodeURIComponent(msg);
 $('formSuccess').classList.remove('hidden');
 const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.click();
 // Keep data intact if WhatsApp was blocked or the user wants to retry.
});
});

(function(){
 const overlay=document.getElementById('zadWelcome');
 if(!overlay)return;
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 let closed=false;
 function closeIntro(){
   if(closed)return;
   closed=true;
   overlay.classList.add('is-closing');
   overlay.setAttribute('aria-hidden','true');
   window.setTimeout(()=>overlay.remove(),reduced?0:900);
 }
 // The welcome screen reveals the website on its own; a tap or Escape closes it sooner.
 window.setTimeout(closeIntro,reduced?350:2700);
 overlay.addEventListener('click',closeIntro);
 document.addEventListener('keydown',function(e){if(e.key==='Escape')closeIntro();});
})();
