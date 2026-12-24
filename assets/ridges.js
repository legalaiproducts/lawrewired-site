// The cover's ridgelines, gently moving. Still for anyone who has asked for less motion.
{const c=document.getElementById('ridges'),x=c.getContext('2d'),N=46;let s=7,w,h,vis=true;
const r=()=>(s=(s*16807)%2147483647)/2147483647;
const L=Array.from({length:N},()=>Array.from({length:4},()=>[.18+.68*r(),.022+.048*r(),.2+.8*r(),r()*6.28]));
const still=matchMedia('(prefers-reduced-motion: reduce)');
function draw(ms){const t=ms/1000,W=c.clientWidth,H=c.clientHeight,d=Math.min(devicePixelRatio||1,2);
  if(w!==W||h!==H){w=W;h=H;c.width=W*d;c.height=H*d}
  x.setTransform(d,0,0,d,0,0);x.fillStyle='#121212';x.fillRect(0,0,W,H);
  const field=Math.min(H*.72,Math.max(430,W*.52)),top=field*.24,gap=field*.76/N,wide=Math.max(W,760),off=(W-wide)/2;
  L.forEach((P,k)=>{const y0=top+k*gap,band=Math.exp(-(((k-20)/14)**2)),red=k===9||k===19,f=k<21?1:Math.max(.1,1-(k-21)/20);
    x.beginPath();for(let X=0;X<=W+6;X+=6){const u=(X-off)/wide;let y=0;for(const p of P)y+=p[2]*(1+.2*Math.sin(t*.7+p[3]))*Math.exp(-(((u-p[0])/p[1])**2));
      const Y=y0-y*field*.19*band*Math.exp(-(((u-.56)/.27)**2));X?x.lineTo(X,Y):x.moveTo(X,Y)}
    x.save();x.lineTo(W+6,H);x.lineTo(0,H);x.fillStyle='#121212';x.fill();x.restore();
    x.beginPath();for(let X=0;X<=W+6;X+=6){const u=(X-off)/wide;let y=0;for(const p of P)y+=p[2]*(1+.2*Math.sin(t*.7+p[3]))*Math.exp(-(((u-p[0])/p[1])**2));
      const Y=y0-y*field*.19*band*Math.exp(-(((u-.56)/.27)**2));X?x.lineTo(X,Y):x.moveTo(X,Y)}
    x.strokeStyle=red?`rgba(196,70,43,${f})`:`rgba(244,242,237,${.6*f})`;x.lineWidth=red?1.8:1.1;x.stroke()})}
function loop(ms){if(vis)draw(ms);if(!still.matches)requestAnimationFrame(loop)}
new IntersectionObserver(e=>{vis=e[0].isIntersecting}).observe(c);
new ResizeObserver(()=>still.matches&&draw(0)).observe(c);
draw(0);requestAnimationFrame(loop)}
