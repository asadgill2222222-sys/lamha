const sheet=document.querySelector('#menu');
const toggle=document.querySelector('.toggle');
toggle.addEventListener('click',()=>{
  sheet.showModal();
  toggle.setAttribute('aria-expanded','true');
});
sheet.querySelector('.close').addEventListener('click',()=>sheet.close());
sheet.addEventListener('close',()=>{
  toggle.setAttribute('aria-expanded','false');
  toggle.focus();
});
sheet.addEventListener('keydown',event=>{
  if(event.key!=='Tab')return;
  const links=sheet.querySelectorAll('a,button');
  const first=links[0],last=links[links.length-1];
  if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
  if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
});
const hero=document.querySelector('.hero'), booking=document.querySelector('.closing .primary'), floating=document.querySelector('.float');
function update(){
 const rect=booking.getBoundingClientRect();
 floating.hidden=hero.getBoundingClientRect().bottom>0 || (rect.top<innerHeight && rect.bottom>0);
 floating.inert=floating.hidden;
}
new IntersectionObserver(update).observe(hero);
new IntersectionObserver(update).observe(booking);
const journeys=document.querySelectorAll('.journey');
function progress(){
 for(const journey of journeys){
  const rect=journey.getBoundingClientRect();
  journey.style.setProperty('--progress',Math.max(0,Math.min(1,(innerHeight*.65-rect.top)/rect.height)));
 }
}
if(journeys.length&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 window.addEventListener('scroll',progress,{passive:true});progress();
}
