{
  const r=document.documentElement,b=document.getElementById('mode');
  const sys=()=>matchMedia('(prefers-color-scheme: dark)').matches;
  const dark=()=>r.dataset.theme?r.dataset.theme==='dark':sys();
  const label=()=>{const d=dark();b.textContent=d?'Day':'Night';b.setAttribute('aria-label','Switch to '+(d?'day':'night')+' mode')};
  try{const s=localStorage.getItem('theme');if(s)r.dataset.theme=s}catch(e){}
  const tc=()=>document.querySelectorAll('meta[name=theme-color]').forEach(m=>{if(r.dataset.theme){m.setAttribute('content',r.dataset.theme==='dark'?'#121212':'#ffffff');m.removeAttribute('media')}});
  b.hidden=false;label();tc();
  b.addEventListener('click',()=>{r.dataset.theme=dark()?'light':'dark';try{localStorage.setItem('theme',r.dataset.theme)}catch(e){}label();tc()});
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change',label);
}
{
  const f=document.querySelector('footer'),d=f&&f.querySelector('span:last-child');
  if(d&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
    d.style.cursor='pointer';d.style.userSelect='none';d.title='Cleared for takeoff';
    let busy=false;
    d.addEventListener('click',()=>{
      if(busy||window.__flying)return;busy=true;
      const W=f.clientWidth,p=document.createElementNS('http://www.w3.org/2000/svg','svg');
      p.setAttribute('viewBox','0 0 48 16');p.setAttribute('aria-hidden','true');
      p.innerHTML='<path fill="currentColor" d="M4 8H38C43 8 46 10 46 11C46 12 43 13 38 13H8L4 11ZM4 8L2 2H6L11 8ZM18 11H26L22 15H19ZM3 9H9L8 10H3Z"/>';
      p.style.cssText='position:absolute;left:0;bottom:1px;width:42px;height:14px;color:var(--ink);transform-origin:70% 80%';
      const box=document.createElement('div'),vw=document.documentElement.clientWidth,fl=f.getBoundingClientRect().left;
      box.style.cssText=`position:absolute;left:0;bottom:100%;width:${Math.max(0,vw-fl)}px;height:360px;overflow:hidden;pointer-events:none`;
      box.appendChild(p);f.style.position='relative';f.appendChild(box);
      const T=3200,tr=.55*T,xr=.55*W,acc=2*xr/(tr*tr),vr=acc*tr,t0=performance.now();
      const step=now=>{
        const t=now-t0;let x,y=0,ang=0,op=1;
        if(t<tr){x=.5*acc*t*t}
        else{const d=t-tr;x=xr+vr*d+.5*acc*.35*d*d;const m=Math.tan(12*Math.PI/180),c=m/200,xd=x-xr,x1=m/c,sl=Math.min(m,c*xd);y=xd<x1?-c/2*xd*xd:-c/2*x1*x1-m*(xd-x1);const path=-Math.atan(sl)*180/Math.PI,k=Math.min(1,d/450),e=k*(2-k);ang=e*Math.min(-9,path-5)}
        if(t>.82*T)op=Math.max(0,1-(t-.82*T)/(.18*T));
        p.style.transform=`translate(${x}px,${y}px) rotate(${ang}deg)`;p.style.opacity=op;
        if(t<T)requestAnimationFrame(step);else{box.remove();busy=false}
      };
      requestAnimationFrame(step);
    });
  }
}
