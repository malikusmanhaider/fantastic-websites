// Atmospheric animation only: the original planet pixels remain untouched.
export function createStarfield(host,reduced){
  const canvas=document.createElement('canvas');canvas.className='starfield';host.append(canvas);
  const ctx=canvas.getContext('2d');if(!ctx)return;
  let width=0,height=0,diameter=0,elapsed=0,last=performance.now();
  const stars=Array.from({length:95},()=>({x:Math.random(),y:Math.random(),r:.35+Math.random()*1.1,phase:Math.random()*6.28,speed:.2+Math.random()*.35}));
  let glow=[191,222,242],targetGlow=glow.slice();
  function resize(){
    const rect=host.getBoundingClientRect();width=rect.width;height=rect.height;
    diameter=Math.min(width*.94,height*.81);
    document.documentElement.style.setProperty('--planet-diameter',diameter+'px');
    const dpr=Math.min(devicePixelRatio,2);canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);
  }
  new ResizeObserver(resize).observe(host);resize();
  function draw(now){
    requestAnimationFrame(draw);const dt=Math.min((now-last)/1000,.05);last=now;
    if(document.hidden)return;
    if(!reduced.matches)elapsed+=dt;
    ctx.clearRect(0,0,width,height);ctx.save();
    // Broad soft pools orbit the limb; never draw a hard outline over the photo.
    glow=glow.map((value,i)=>value+(targetGlow[i]-value)*(reduced.matches?1:1-Math.exp(-dt*2)));
    for(let i=0;i<3;i++){
      const angle=elapsed*.12+i*Math.PI*2/3;
      const x=width/2+Math.cos(angle)*diameter*.49,y=height/2+Math.sin(angle)*diameter*.49;
      const radius=diameter*.16,pulse=.09+.04*Math.sin(elapsed*.65+i*2);
      const halo=ctx.createRadialGradient(x,y,0,x,y,radius);
      halo.addColorStop(0,`rgba(${glow.map(Math.round).join(',')},${pulse})`);
      halo.addColorStop(1,`rgba(${glow.map(Math.round).join(',')},0)`);
      ctx.fillStyle=halo;ctx.fillRect(x-radius,y-radius,radius*2,radius*2);
    }
    ctx.beginPath();ctx.rect(0,0,width,height);ctx.arc(width/2,height/2,diameter*.53,0,Math.PI*2);ctx.clip('evenodd');
    for(const star of stars){
      const x=star.x*width;
      const y=star.y*height;
      const shimmer=.5+.5*Math.sin(elapsed*(.55+star.speed)+star.phase);
      const brightness=.22+.65*shimmer;
      if(star.r>.95){
        const radius=5+shimmer*9,halo=ctx.createRadialGradient(x,y,0,x,y,radius);
        halo.addColorStop(0,`rgba(217,236,255,${.14+shimmer*.24})`);
        halo.addColorStop(.25,`rgba(150,199,255,${shimmer*.12})`);
        halo.addColorStop(1,'rgba(150,199,255,0)');
        ctx.fillStyle=halo;ctx.fillRect(x-radius,y-radius,radius*2,radius*2);
      }
      ctx.fillStyle=`rgba(210,230,255,${brightness})`;ctx.shadowColor='#c5e2ff';ctx.shadowBlur=star.r>1?7:0;
      ctx.beginPath();ctx.arc(x,y,star.r,0,Math.PI*2);ctx.fill();
    }
    ctx.shadowBlur=0;
    ctx.restore();
  }
  requestAnimationFrame(draw);
  return {setColor(hex){targetGlow=[1,3,5].map(start=>parseInt(hex.slice(start,start+2),16));}};
}

