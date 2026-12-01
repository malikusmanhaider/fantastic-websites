import { gsap } from 'gsap';
import { createStarfield } from './starfield.js';

const menuItems = [
  {label:'Verdant',icon:'leaf-outline',href:'#verdant',image:'verdant'},
  {label:'Violet',icon:'flash-outline',href:'#violet',image:'violet'},
  {label:'Crimson',icon:'flame-outline',href:'#crimson',image:'crimson'},
  {label:'Solar',icon:'sunny-outline',href:'#solar',image:'solar'},
  {label:'Lunar',icon:'moon-outline',href:'#lunar',image:'lunar'},
  {label:'Azure',icon:'water-outline',href:'#azure',image:'azure'},
];
const overlay=document.querySelector('.menu-overlay'), wheel=document.querySelector('.circular-menu');
const joystick=document.querySelector('.joystick'), toggle=document.querySelector('.menu-toggle-btn'), close=document.querySelector('.close-btn');
const chrome=[document.querySelector('.menu-overlay-nav'),document.querySelector('.menu-overlay-footer')];
const reduced=matchMedia('(prefers-reduced-motion: reduce)'), coarse=matchMedia('(pointer: coarse)');
const background=document.querySelector('.world-background');
const starfield=createStarfield(background,reduced);
// Measured source-image limb, excluding the diffuse atmosphere.
const planetBounds={verdant:[830.4,448.2,780.75],violet:[830.24,453.62,801.85],crimson:[828.07,462.2,795.64],solar:[826.63,455.37,790.2],lunar:[832.26,444.62,744.7],azure:[827.03,442.69,764.23]};
const worldImages=menuItems.map((item,index)=>{
  const image=new Image();image.alt='';image.src=`/media/${item.image}.png`;
  const [cx,cy,diameter]=planetBounds[item.image];
  image.style.width=`calc(var(--planet-diameter) * ${1672/diameter})`;
  image.style.height=`calc(var(--planet-diameter) * ${941/diameter})`;
  image.style.transform=`translate(${-cx/1672*100}%,${-cy/941*100}%)`;
  const layer=document.createElement('div');layer.className='world-layer';
  layer.style.opacity='0';layer.append(image);
  const disc=document.createElement('div');disc.className='planet-disc';
  const surface=image.cloneNode();surface.style.left='50%';surface.style.top='50%';
  disc.append(surface);layer.append(disc);background.append(layer);return image;
});
const worldLayers=worldImages.map(image=>image.parentElement);
let worldRequest=0,worldLayer=1;
async function changeWorld(item){
  const request=++worldRequest,index=menuItems.indexOf(item),image=worldImages[index];
  try { await image.decode(); } catch { if(request===worldRequest)document.querySelector('.world-status').textContent='Image unavailable · Try another world';return; }
  if(request!==worldRequest)return;
  const colors={verdant:'#42efa3',violet:'#9682ff',crimson:'#ff592c',solar:'#ffb24d',lunar:'#bfdef2',azure:'#48cbff'};
  background.style.setProperty('--world-glow',colors[item.image]);
  starfield?.setColor(colors[item.image]);
  gsap.killTweensOf(worldLayers);
  const layer=image.parentElement;
  layer.style.zIndex=String(++worldLayer);
  gsap.to(layer,{opacity:1,duration:reduced.matches?0:.85,ease:'power2.inOut',onComplete:()=>{
    if(request===worldRequest)worldLayers.forEach(other=>{if(other!==layer)other.style.opacity='0';});
  }});
  document.querySelector('.selection').textContent=item.label;
  document.querySelector('.world-status').textContent=`0${index+1} / ${item.label}`;
  segments.forEach((segment,i)=>{if(i===index)segment.setAttribute('aria-current','true');else segment.removeAttribute('aria-current');});
}
let isOpen=false,isMenuAnimating=false,activeSegment=-1,pointerId=null;
let currentX=0,currentY=0,targetX=0,targetY=0,centerX=0,centerY=0;
function highlight(index){
  if(index===activeSegment)return;
  if(activeSegment>=0)segments[activeSegment].classList.remove('is-active');
  activeSegment=index;
  if(index>=0){segments[index].classList.add('is-active');}
}
function select(item){
  if(isMenuAnimating)return;
  history.replaceState(null,'',item.href);
  changeWorld(item);
  if(isOpen)toggleMenu();
}
const segments=menuItems.map((item,index)=>{
  const link=document.createElement('a');link.className='menu-segment';link.href=item.href;
  link.innerHTML=`<span class="segment-content"><ion-icon name="${item.icon}" aria-hidden="true"></ion-icon><span class="label">${item.label}</span></span>`;
  link.addEventListener('pointerenter',()=>{if(isOpen&&pointerId===null)highlight(index);});
  link.addEventListener('pointerleave',()=>{if(pointerId===null)highlight(-1);});
  link.addEventListener('focus',()=>{if(isOpen)highlight(index);});
  link.addEventListener('blur',()=>{if(pointerId===null)highlight(-1);});
  link.addEventListener('click',event=>{event.preventDefault();select(item);});
  wheel.append(link);return link;
});
function layout(){
  const limit=Math.min(innerWidth*.9,innerHeight*.9);
  const size=innerWidth<1000?Math.min(limit,480):Math.min(limit,700);
  const center=size/2,inner=size*.08,outer=size*.42,content=size*.28,gap=coarse.matches?.7:.19;
  wheel.style.width=wheel.style.height=size+'px';
  const point=(radius,angle)=>{const rad=(angle-90)*Math.PI/180;return [center+radius*Math.cos(rad),center+radius*Math.sin(rad)];};
  segments.forEach((segment,index)=>{
    const start=60*index+gap,end=60*(index+1)-gap;
    const a=point(inner,start),b=point(outer,start),c=point(outer,end),d=point(inner,end);
    const shape=`path('M ${a} L ${b} A ${outer} ${outer} 0 0 1 ${c} L ${d} A ${inner} ${inner} 0 0 0 ${a} Z')`;
    segment.style.clipPath=shape;segment.style.webkitClipPath=shape;
    const [x,y]=point(content,60*index+30),label=segment.querySelector('.segment-content');
    label.style.left=x+'px';label.style.top=y+'px';
  });
}
function shuffled(){const list=[...segments];for(let i=list.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[list[i],list[j]]=[list[j],list[i]];}return list;}
function stopDrag(){
  const id=pointerId;pointerId=null;targetX=targetY=0;highlight(-1);
  if(id!==null&&joystick.hasPointerCapture(id))joystick.releasePointerCapture(id);
}
function toggleMenu(){
  if(isMenuAnimating)return;
  isMenuAnimating=true;isOpen=!isOpen;stopDrag();
  gsap.killTweensOf([overlay,joystick,...chrome,...segments]);
  toggle.setAttribute('aria-expanded',String(isOpen));
  if(reduced.matches){
    overlay.inert=!isOpen;overlay.setAttribute('aria-hidden',String(!isOpen));
    overlay.style.pointerEvents=isOpen?'all':'none';
    gsap.set([overlay,...chrome,...segments],{opacity:isOpen?1:0});gsap.set(joystick,{scale:isOpen?1:0});
    isMenuAnimating=false;(isOpen?close:toggle).focus();return;
  }
  if(isOpen){
    overlay.inert=false;overlay.setAttribute('aria-hidden','false');overlay.style.pointerEvents='all';
    gsap.to(overlay,{opacity:1,duration:.3,ease:'power2.out'});
    gsap.to(joystick,{scale:1,duration:.45,delay:.05,ease:'power3.out'});
    gsap.set(chrome,{opacity:0});
    gsap.to(chrome,{opacity:1,duration:.35,delay:.1,ease:'power2.inOut',onComplete:()=>gsap.set(chrome,{opacity:1})});
    let completed=0;
    segments.forEach((segment,position)=>{
      gsap.set(segment,{opacity:0});
      gsap.to(segment,{opacity:1,duration:.4,delay:position*.035,ease:'power2.inOut',onComplete:()=>{
        gsap.set(segment,{opacity:1});if(++completed===segments.length){isMenuAnimating=false;close.focus();}
      }});
    });
  } else {
    gsap.to(chrome,{opacity:0,duration:.2,ease:'power2.inOut',onComplete:()=>gsap.set(chrome,{opacity:0})});
    gsap.to(joystick,{scale:0,duration:.25,ease:'power2.in'});
    segments.forEach((segment,position)=>gsap.to(segment,{opacity:0,duration:.2,delay:position*.015,onComplete:()=>gsap.set(segment,{opacity:0})}));
    gsap.to(overlay,{opacity:0,duration:.3,delay:.15,ease:'power2.out',onComplete:()=>{
      overlay.style.pointerEvents='none';overlay.inert=true;overlay.setAttribute('aria-hidden','true');isMenuAnimating=false;toggle.focus();
    }});
  }
}
toggle.addEventListener('click',toggleMenu);close.addEventListener('click',toggleMenu);
overlay.addEventListener('click',event=>{if(isOpen&&event.target===overlay)toggleMenu();});
joystick.addEventListener('pointerdown',event=>{
  if(!isOpen||isMenuAnimating||pointerId!==null||event.button!==0)return;
  pointerId=event.pointerId;const rect=wheel.getBoundingClientRect();centerX=rect.left+rect.width/2;centerY=rect.top+rect.height/2;
  joystick.setPointerCapture(pointerId);joystick.focus();if(event.cancelable)event.preventDefault();
});
document.addEventListener('pointermove',event=>{
  if(event.pointerId!==pointerId)return;
  const dx=event.clientX-centerX,dy=event.clientY-centerY,distance=Math.hypot(dx,dy);
  const factor=distance<=20?0:Math.min(1,25/distance);targetX=dx*factor;targetY=dy*factor;
  if(event.cancelable)event.preventDefault();
},{passive:false});
for(const type of ['pointerup','pointercancel'])document.addEventListener(type,event=>{if(event.pointerId===pointerId)stopDrag();});
joystick.addEventListener('lostpointercapture',()=>{if(pointerId!==null)stopDrag();});
joystick.addEventListener('keydown',event=>{
  if(!isOpen||isMenuAnimating)return;
  if(['ArrowRight','ArrowDown','ArrowLeft','ArrowUp'].includes(event.key)){
    event.preventDefault();highlight((activeSegment+(['ArrowRight','ArrowDown'].includes(event.key)?1:5)+6)%6);
  }else if((event.key==='Enter'||event.key===' ')&&activeSegment>=0){event.preventDefault();select(menuItems[activeSegment]);}
});
document.addEventListener('keydown',event=>{
  if(!isOpen)return;
  if(event.key==='Escape'){event.preventDefault();toggleMenu();}
  if(event.key==='Tab'){
    const focusable=[...overlay.querySelectorAll('a,button')],first=focusable[0],last=focusable.at(-1);
    if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
    else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
  }
});
let width=innerWidth,resizeTimer;
function resize(){clearTimeout(resizeTimer);resizeTimer=setTimeout(()=>{if(innerWidth===width)return;width=innerWidth;stopDrag();layout();},150);}
window.addEventListener('resize',resize);window.addEventListener('orientationchange',resize);coarse.addEventListener('change',layout);
window.addEventListener('blur',stopDrag);
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopDrag();});
layout();gsap.set(joystick,{scale:0});gsap.set(chrome,{opacity:0});
changeWorld(menuItems.find(item=>item.href===location.hash)||menuItems[0]);
function animate(){
  currentX+=(targetX-currentX)*.15;currentY+=(targetY-currentY)*.15;
  if(isOpen)gsap.set(joystick,{x:currentX,y:currentY});
  if(pointerId!==null){
    if(Math.hypot(currentX,currentY)>20){const angle=Math.atan2(currentY,currentX)*180/Math.PI;highlight(Math.floor(((angle+450)%360)/60)%6);}
    else highlight(-1);
  }
  requestAnimationFrame(animate);
}
requestAnimationFrame(animate);

