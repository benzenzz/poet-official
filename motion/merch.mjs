// Hội Chợ Mùi Xuân motion:
// - the stage: the hero lifts, the combo's box turns once behind its cover line, the five envelopes rise from
//   behind it and later leave, then its tray slides out, the four tickets rise into a row and the bag pops out beside it; drag the bag and counters fall out;
// - the scent strip, the shoot and the collection slide sideways as the page scrolls;
// - the closing playground: the pieces fall, collide, get shoved by a passing mouse, and can be grabbed and thrown;
// - a mouse wheel eases the page toward where it was sent (a short lag and glide); keyboard, touch and scrollbar stay native.
const clamp=v=>Math.min(1,Math.max(0,v));
const seg=(p,a,b)=>clamp((p-a)/(b-a));
const lerp=(a,b,t)=>a+(b-a)*t;
const out3=t=>1-(1-t)**3;
const inOut=t=>t<.5?4*t*t*t:1-(-2*t+2)**3/2;
const back=t=>1+2.2*(t-1)**3+1.2*(t-1)**2; // overshoots a little, for things popping out

export function initMerch({full}){
  const page=document.querySelector('.mx-page');
  if(!page)return;
  lightbox(page);
  if(!full)return;
  page.classList.add('m-merch');
  const nav=document.querySelector('.site-nav');
  let navH=0;
  const parts=[stage(page),...[...page.querySelectorAll('[data-strip]')].filter(s=>!(s.classList.contains('mx-shoot')&&matchMedia('(max-width:56.25rem)').matches)).map(strip),slogans(page)].filter(Boolean);
  const size=()=>{navH=nav?.offsetHeight||0;page.style.setProperty('--mx-nav',`${navH}px`);for(const p of parts)p.size();};
  let queued=false;
  const tick=()=>{queued=false;for(const p of parts)p.render(navH);};
  const queue=()=>{if(!queued){queued=true;requestAnimationFrame(tick);}};
  addEventListener('scroll',queue,{passive:true});
  addEventListener('resize',()=>{size();queue();});
  document.fonts.ready.then(()=>{size();queue();});
  size();tick();
  playground(page);
  smoothWheel();
}

// ---- Collection lightbox ---------------------------------------------------------------------
// Detail tiles carry data-full; a click opens that photo in a native modal dialog (Esc, the × or the backdrop close it).
function lightbox(page){
  const dlg=page.querySelector('.mx-lightbox');
  if(!dlg?.showModal)return;
  const pic=dlg.querySelector('img'),cap=dlg.querySelector('p');
  page.addEventListener('click',e=>{
    const b=e.target.closest('[data-full]');
    if(!b)return;
    const t=b.querySelector('img');
    pic.src=b.dataset.full;pic.alt=t?.alt||'';cap.textContent=b.dataset.caption||'';
    dlg.showModal();
  });
  dlg.addEventListener('click',e=>{if(e.target===dlg||e.target.closest('.mx-lightbox-close'))dlg.close();});
}

// ---- Wheel easing ----------------------------------------------------------------------------
// Each wheel step moves a target; the page glides a tenth of the way there every frame. Only for a fine
// pointer and without reduced motion; any other scroll (keys, scrollbar, links, touch) cancels the glide.
function smoothWheel(){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches||!matchMedia('(pointer: fine)').matches)return;
  const root=document.documentElement;
  let target=0,cur=0,raf=0;
  const step=()=>{cur+=(target-cur)*.1;
    if(Math.abs(target-cur)<.5){cur=target;raf=0;}else raf=requestAnimationFrame(step);
    scrollTo({top:cur,behavior:'instant'});};
  const scroller=el=>{for(;el&&el!==root&&el!==document.body;el=el.parentElement){const o=getComputedStyle(el).overflowY;if((o==='auto'||o==='scroll')&&el.scrollHeight>el.clientHeight)return true;}return false;};
  addEventListener('wheel',e=>{
    if(e.ctrlKey||Math.abs(e.deltaX)>Math.abs(e.deltaY)||scroller(e.target))return;
    e.preventDefault();
    if(!raf)cur=target=scrollY;
    target=Math.min(Math.max(target+e.deltaY*(e.deltaMode===1?40:e.deltaMode===2?innerHeight:1),0),root.scrollHeight-innerHeight);
    if(!raf)raf=requestAnimationFrame(step);
  },{passive:false});
  addEventListener('scroll',()=>{if(raf&&Math.abs(scrollY-cur)>3){cancelAnimationFrame(raf);raf=0;}},{passive:true});
}

// ---- Stage ---------------------------------------------------------------------------------
// Box poses along the scroll: p, x and y as fractions of the frame, scale, rotations in degrees.
// From the first pose the box turns two half turns (ry -30 → 150 → 330) while the combo shows what it holds, stops once
// that set is out and holds still with it, then turns to face front (360) as it moves right of the lì xì and lô tô copy.
// It stays shut until the envelopes have left.
const POSES={
  wide:[[0,0,1,.8,-72,-30,-14],[.08,0,.06,1,-34,40,-6],[.175,0,.03,1.01,-26,150,-1],[.24,0,0,.86,-18,330,4],[.34,0,0,.86,-18,330,4],[.375,.18,.2,.55,-50,360,0],[1,.18,.2,.55,-50,360,0]],
  narrow:[[0,0,1.1,.8,-72,-30,-14],[.08,0,-.01,.9,-34,40,-6],[.175,0,-.015,.9,-26,150,-1],[.24,0,-.02,.9,-18,330,4],[.34,0,-.02,.9,-18,330,4],[.375,0,.24,.55,-50,360,0],[1,0,.24,.55,-50,360,0]]
};
// Where the bag lands beside the open box, as fractions of the frame from the box's centre. The tickets line up above it.
const BAG={wide:[.2,.27],narrow:[.14,.41]};
const LIVE=.86;
function pose(list,p){
  let i=1;while(i<list.length-1&&p>list[i][0])i++;
  const a=list[i-1],b=list[i],t=inOut(seg(p,a[0],b[0]));
  return a.map((v,k)=>lerp(v,b[k],t));
}
function stage(page){
  const el=page.querySelector('[data-stage]');
  if(!el)return null;
  el.classList.add('is-staged');
  const pin=el.querySelector('.mx-stage-pin'),hero=el.querySelector('.mx-hero'),box=el.querySelector('.mx-box'),tray=el.querySelector('.mx-tray');
  const copies=['a','b','c'].map(k=>el.querySelector(`[data-layer="${k}"]`));
  const envs=[...el.querySelectorAll('.mx-env')],words=[...el.querySelectorAll('.mx-display')];
  const brief=[...copies[0].querySelectorAll('.mx-copy-foot,.mx-price')];
  const [comboWord,sideWords]=words[0].children,parts=[...copies[0].querySelectorAll('.mx-parts span')];
  const card=el.querySelector('.mx-peek-card'),book=el.querySelector('.mx-peek-book');
  const loot=[...el.querySelectorAll('.mx-loot-item')].map(n=>({n,ox:0,oy:0}));
  const bag=loot[loot.length-1],spill=spiller(el.querySelector('[data-spill]'));
  const LEN=10; // the stage plays over ten screens of scroll
  let dist=1,W=0,H=0,HH=0,bw=0,ew=0,tw=0,narrow=false,p=0,orig=[0,0],cx=0,ticketY=0,bs=1,live=false,looping=false,ptr=null,peek=null,burst=false;
  // Prices in the hero jump to the moment their product is on stage.
  const at={'#combo':.27,'#li-xi':.53,'#lo-to':.9};
  const navOf=()=>parseFloat(getComputedStyle(page).getPropertyValue('--mx-nav'))||0;
  const topAt=q=>el.getBoundingClientRect().top+scrollY-navOf()+dist*q;
  page.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');const q=a&&at[a.getAttribute('href')];
    if(q==null)return;e.preventDefault();scrollTo({top:topAt(q),behavior:'smooth'});});
  // Tabbing to an envelope brings the stage to the moment the envelopes are in their row.
  el.addEventListener('focusin',e=>{if(!e.target.closest('.mx-env'))return;const y=topAt(.54);if(Math.abs(scrollY-y)>dist*.04)scrollTo({top:y,behavior:'auto'});});
  // A copy layer fades and rises in over [a,b] and out over [c,d].
  const fade=(node,a,b,c,d)=>{const o=Math.min(seg(p,a,b),1-seg(p,c,d));const y=p<b?(1-out3(seg(p,a,b)))*40:-out3(seg(p,c,d))*40;
    node.style.opacity=o.toFixed(3);node.style.transform=`translate3d(0,${y.toFixed(1)}px,0)`;};
  // The tickets rise out of the tray one by one and line up, like the envelopes before them; the bag pops out beside
  // the box. Then they float; near the pointer the tickets lean away. The bag stays put and glows (CSS) so it reads
  // as the thing to grab.
  const drawLoot=now=>{
    const z=bw*.3,[ox,oy]=orig,th=tw*1.33;
    loot.forEach((it,i)=>{
      let bxF,byF,x,y,r,sc,o;
      if(peek){ // the combo peek: the lô tô set fans out of the tray, then goes back in
        const k=i-2,t=peek.pop(i),[gx,gy]=peek.loot;
        x=lerp(ox,gx+k*tw*peek.s*.62,t);y=lerp(oy,gy+k*k*tw*.03,t);r=k*7*t;sc=lerp(.3,peek.s,Math.min(t,1));o=peek.show(i);
        it.n.style.opacity=o.toFixed(3);
        it.n.style.transform=`translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,${z.toFixed(1)}px) rotate(${r.toFixed(2)}deg) scale(${sc.toFixed(3)})`;
        return;
      }
      if(it===bag){
        const [lx,ly]=narrow?BAG.narrow:BAG.wide,k=back(seg(p,.7,.765));
        bxF=cx+lx*W;byF=ly*H;x=lerp(ox,bxF,k);y=lerp(oy,byF,k);r=0;sc=lerp(.25,1,Math.min(k,1.06));o=seg(p,.7,.72);
      }else{
        const k=i-1.5,rise=out3(seg(p,.68+i*.02,.77+i*.02)),spread=inOut(seg(p,.76,.84));
        bxF=cx+k*tw*1.12;byF=ticketY;
        x=lerp(lerp(ox+k*bw*bs*.14,ox+k*bw*bs*.17,rise),bxF,spread);
        y=lerp(lerp(oy,oy-bw*bs*.28-th*.25,rise),byF,spread);
        r=lerp(k*7*rise,k*2.5,spread);sc=lerp(.4,1,rise);o=seg(p,.68+i*.02,.71+i*.02);
      }
      if(live){
        const bob=now/1000*1.3+i*1.7;x+=Math.cos(bob*.7)*4;y+=Math.sin(bob)*7;r+=Math.sin(bob*.8)*2;
        if(it.held){it.ox=ptr.x-it.gx-bxF;it.oy=ptr.y-it.gy-byF;}
        else{let tx=0,ty=0;
          if(ptr&&it!==bag){const dx=bxF-ptr.x,dy=byF-ptr.y,d=Math.hypot(dx,dy)||1,R=Math.max(W,H)*.16,f=Math.max(0,1-d/R);tx=dx/d*f*f*R*.45;ty=dy/d*f*f*R*.45;}
          it.ox=lerp(it.ox,tx,.12);it.oy=lerp(it.oy,ty,.12);}
      }else{it.ox=lerp(it.ox,0,.2);it.oy=lerp(it.oy,0,.2);}
      x+=it.ox;y+=it.oy;it.x=x;it.y=y;
      it.n.style.opacity=o.toFixed(3);
      it.n.style.transform=`translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,${z.toFixed(1)}px) rotate(${r.toFixed(2)}deg) scale(${sc.toFixed(3)})`;
    });
  };
  const loop=now=>{
    const on=live&&el.getBoundingClientRect().bottom>0;
    drawLoot(now);spill.step(now,W,H,on);
    if(on||spill.busy())requestAnimationFrame(loop);else looping=false;
  };
  const wake=()=>{if(!looping){looping=true;requestAnimationFrame(loop);}};
  const toWorld=e=>{const r=pin.getBoundingClientRect();return {x:e.clientX-r.left-W/2,y:e.clientY-r.top-H/2};};
  pin.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'||bag.held)ptr=toWorld(e);});
  pin.addEventListener('pointerleave',()=>{if(!bag.held)ptr=null;});
  // Drag the bag: counters fall out of it as it moves; a tap shakes a few out.
  let moved=0,last=null;
  bag.n.addEventListener('pointerdown',e=>{if(!live)return;e.preventDefault();bag.n.setPointerCapture(e.pointerId);ptr=toWorld(e);
    bag.gx=ptr.x-bag.x+bag.ox;bag.gy=ptr.y-bag.y+bag.oy;bag.held=true;bag.n.classList.add('is-held');moved=0;last={...ptr,t:e.timeStamp};wake();});
  bag.n.addEventListener('pointermove',e=>{if(!bag.held)return;const q=toWorld(e),d=Math.hypot(q.x-last.x,q.y-last.y),dt=Math.max(e.timeStamp-last.t,8)/1000;
    moved+=d;if(moved>34){moved=0;spill.drop(W/2+bag.x,H/2+bag.y,(q.x-last.x)/dt*.35,(q.y-last.y)/dt*.35-260);}last={...q,t:e.timeStamp};});
  const release=()=>{if(!bag.held)return;bag.held=false;bag.n.classList.remove('is-held');
    if(moved<6&&!spill.count())for(let i=0;i<4;i++)spill.drop(W/2+bag.x,H/2+bag.y,(Math.random()-.5)*500,-500-Math.random()*300);};
  bag.n.addEventListener('pointerup',release);bag.n.addEventListener('pointercancel',release);
  // Hover: gently spill 2–3 counters whenever the bag is visible (p≥0.75), drag not required.
  bag.n.addEventListener('pointerenter',()=>{
    if(p<.75)return;
    for(let i=0;i<3;i++)spill.drop(W/2+bag.x,H/2+bag.y,(Math.random()-.5)*350,-280-Math.random()*200);
    wake();
  });
  return {
    size(){W=pin.clientWidth;H=pin.clientHeight;narrow=W<900;dist=H*LEN;el.style.height=`${H+dist}px`;HH=Math.max(H,hero.offsetHeight);
      bw=box.querySelector('.mx-f-top').offsetWidth;ew=envs[0].offsetWidth;tw=loot[0].n.offsetWidth;spill.size();},
    render(navH){
      p=clamp((navH-el.getBoundingClientRect().top)/dist);
      hero.style.transform=`translate3d(0,${(-(narrow?seg(p,0,.1):out3(seg(p,0,.1)))*HH).toFixed(1)}px,0)`; // phones: moves with the finger, so the prices are readable on the way out
      fade(copies[0],.07,.11,.34,.36); // the combo, around the turning box:
      for(const n of [words[0],...brief])fade(n,-1,-.5,2,3); // its name, brief and price
      // On its second half turn the combo shows what it holds, each set under its name: the five envelopes and the
      // combo's red lời ngỏ card (turning to its text side) fly in from the left (they are not in the box), then the box opens and the lô tô set
      // (tickets, bag, guide booklet) pops out of the tray; the tray floor goes empty. The box stops turning and holds
      // with the set for a stretch of scroll; then the lô tô set goes back in, the lì xì leave, the box closes, and only
      // then does it move on to the lì xì chapter.
      const inn=(a,b)=>seg(p,a,b),envIn=i=>out3(inn(.183+i*.004,.203+i*.004)),envOut=inOut(inn(.31,.328));
      const lotT=i=>back(inn(.21+i*.004,.232+i*.004))*(1-inOut(inn(.31,.324))),lotO=i=>inn(.21+i*.004,.216+i*.004)*(1-inn(.318,.326));
      const open=inOut(inn(.203,.218))*(1-inOut(inn(.322,.336)));
      sideWords.style.opacity=(1-inn(.183,.195)*(1-inn(.338,.348))).toFixed(3);
      comboWord.style.opacity=narrow?(1-inn(.183,.195)*(1-inn(.338,.348))).toFixed(3):'';
      el.classList.toggle('is-emptied',(p>.224&&p<.316)||p>.72); // the lô tô set is out of the tray
      fade(copies[2],.4,.46,.56,.6);   // lì xì, while the envelopes rise; the box stays shut
      fade(copies[1],.64,.68,2,3);     // the lô tô set, its price and what is inside, as the box opens
      const [,x,y,s,rx,ry,rz]=pose(narrow?POSES.narrow:POSES.wide,p);
      // The tray slides out along the box's own x; the box shifts back by half so the pair stays centred.
      const slide=Math.max(out3(seg(p,.63,.7))*bw*.82,open*bw*.32),tx=slide*s;
      const bx=x*W-tx/2*Math.cos(ry*Math.PI/180),by=y*H; // the tray points the way the box faces: turned round, it slides out left
      // scale3d, not scale: a 2D scale leaves depth full size and stretches the box front to back.
      box.style.transform=`translate3d(${(bx+(narrow?0:x*W*.08)).toFixed(1)}px,${by.toFixed(1)}px,0) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg) scale3d(${s.toFixed(3)},${s.toFixed(3)},${s.toFixed(3)})`;
      tray.style.transform=`translate3d(${slide.toFixed(1)}px,0,0)`;
      // Envelopes: not part of the box. They rise in turn from behind it, fan into a row just above it and lift
      // away before it opens, leaving the lô tô set on its own.
      const ox=bx+tx*Math.cos(ry*Math.PI/180),eh=ew*2.28,sc=narrow?.8:.78,gap=ew*.12,rowX=narrow?0:ox-tx/2,rowY=narrow?-H*.12:by-bw*s*.3-eh*sc*.5-H*.06;
      orig=[ox,by];cx=x*W;bs=s;ticketY=narrow?0:by-bw*s*.3-tw*1.33*.5-H*.06;
      const spread=inOut(seg(p,.45,.53)),gone=inOut(seg(p,.56,.63));
      if(p>.18&&p<.35){
        // Wide: lì xì left of the box, lô tô right, clear of the open box as it turns (box plus slid-out tray reach about
        // .88 of its width from the centre; the box is a little smaller here); items shrink when the frame is too narrow for that. Narrow: lì xì above, lô tô below.
        const reach=bw*s*.88+16,ps=narrow?.72:Math.min(.7,(W/2-24-reach)/Math.max(3.4*ew,4.2*tw)); // whole group widths: fan plus card, fan plus bag
        const th=tw*1.33,cw=card.offsetWidth*ps,kw=book.offsetWidth*ps,up=bw*s*.5+eh*ps*.5,down=bw*s*.5+th*ps*.5;
        const mid=x*W; // the pair's centre: the box shifts back by half the tray's slide
        const env=narrow?[mid,by-up]:[mid-reach-ew*ps*1.75,by],lot=narrow?[mid,by+down]:[mid+reach+tw*ps*1.8,by];
        const away=-W*.6; // the lì xì enter and leave on the left
        peek={s:ps,env,loot:lot,pop:i=>lotT(i+1),show:i=>lotO(i+1)};
        // the combo's red card in front of the envelope fan, the guide booklet in front of the tickets
        const cx0=env[0]-ew*ps*.75,cy0=env[1]+eh*ps*.36,kx0=lot[0]+tw*ps*.25,ky0=lot[1]+th*ps*.4;
        const ci=envIn(5),ct=ci*(1-envOut),turn=inOut(inn(.222,.24))*Math.PI; // a flip read as a squash: the text side shows past halfway
        card.classList.toggle('is-flipped',turn>Math.PI/2);
        card.style.opacity=(Math.min(1,ci*3)*(1-envOut)).toFixed(3);
        card.style.transform=`translate3d(${(cx0+away*(1-ci)+away*envOut).toFixed(1)}px,${cy0.toFixed(1)}px,${(bw*.55).toFixed(1)}px) rotate(${(-8*ct-20*(1-ct)).toFixed(2)}deg) scale(${(ps*Math.max(.02,Math.abs(Math.cos(turn)))).toFixed(3)},${ps})`;
        const bt=lotT(0);
        book.style.opacity=lotO(0).toFixed(3);
        book.style.transform=`translate3d(${lerp(ox,kx0,bt).toFixed(1)}px,${lerp(by,ky0,bt).toFixed(1)}px,${(bw*.35).toFixed(1)}px) rotate(${(5*bt).toFixed(2)}deg) scale(${lerp(.3,ps,Math.min(bt,1)).toFixed(3)})`;
        const envBottom=Math.max(env[1]+eh*ps*.5,cy0+cw*.61*.5),lotBottom=Math.max(lot[1]+th*ps*.5,ky0+kw*.82*.5);
        const labelY=narrow?[env[1]-eh*ps*.5-36,lotBottom+14]:[Math.max(envBottom,lotBottom)+14,Math.max(envBottom,lotBottom)+14];
        const show=[inn(.195,.205)*(1-inn(.31,.318)),inn(.222,.232)*(1-inn(.31,.318))];
        parts.forEach((n,j)=>{const g=j?lot:env;n.style.opacity=show[j].toFixed(3);
          n.style.transform=`translate3d(${(W/2+g[0]).toFixed(1)}px,${(H/2+labelY[j]).toFixed(1)}px,0)`;});
        peek.envX=i=>away*(1-envIn(i))+away*envOut;
      }else{peek=null;for(const n of [...parts,card,book])n.style.opacity=0;}
      // The lô tô chapter: the combo's lời ngỏ card and the how-to-play booklet lie in front of the tickets. They are
      // the same two elements the combo peek uses, so the peek sets them to 0 outside its own window.
      if(!peek){
        // The guide sits behind the four tickets (they are at z bw*.3), its top half showing above them.
        const lo=inn(.8,.84)*(1-inn(.92,.96)),lift=(1-out3(inn(.8,.84)))*bw*.3; // rises once the tickets are in their row
        const bookY=ticketY-tw*.66-book.offsetHeight*.08;
        book.style.opacity=lo.toFixed(3);
        book.style.transform=`translate3d(${cx.toFixed(1)}px,${(bookY+lift).toFixed(1)}px,${(bw*.1).toFixed(1)}px) rotate(-2deg)`;
      }
      envs.forEach((n,i)=>{
        if(peek){const k=i-2,t=envIn(i)*(1-envOut),[gx,gy]=peek.env;
          const px=gx+k*ew*peek.s*.6+peek.envX(i),py=gy+k*k*ew*.04;
          n.style.opacity=(Math.min(1,envIn(i)*3)*(1-envOut)).toFixed(3);
          n.style.transform=`translate3d(${px.toFixed(1)}px,${py.toFixed(1)}px,${(bw*.5).toFixed(1)}px) rotate(${(k*7*t-20*(1-t)).toFixed(2)}deg) scale(${peek.s})`;
          return;}
        const k=i-2,rise=out3(seg(p,.37+i*.02,.46+i*.02));
        const sx=ox+k*bw*s*.14,sy=by,rx2=ox+k*bw*s*.17,ry2=by-bw*s*.28-eh*.25;
        const px=lerp(lerp(sx,rx2,rise),rowX+k*(ew*sc+gap),spread),py=lerp(lerp(sy,ry2,rise),rowY,spread)-gone*H*(.7+Math.abs(k)*.06);
        const es=lerp(.55,sc,spread),rot=lerp(k*7*rise,k*2.5,spread),pz=lerp(-bw*s*.7,bw*.5,spread); // behind the shut box on the way up, then forward into the row
        n.style.opacity=(seg(p,.37+i*.02,.4+i*.02)*(1-gone)).toFixed(3);
        n.style.transform=`translate3d(${px.toFixed(1)}px,${py.toFixed(1)}px,${pz.toFixed(1)}px) rotate(${rot.toFixed(2)}deg) scale(${es.toFixed(3)})`;
      });
      live=p>LIVE;
      el.classList.toggle('is-live',p>.5); // envelopes and bag take the pointer from here
      el.classList.toggle('is-bag-live',live); // bag glows only when drag actually works
      el.classList.toggle('is-gone',p>.6);   // the envelopes have left
      if(!live&&bag.held){bag.held=false;bag.n.classList.remove('is-held');}
      // Counters are cleared when the stage scrolls back past the peek, and while the lì xì chapter is on screen.
      if(p<.2||(p>.33&&p<.5)){spill.clear();burst=false;}
      // The bag is the last thing out: once the hold has begun, a further scroll bursts it and the counters spill out.
      // Only inside the hold: past .33 the set is going back in, and a burst there would never be cleared.
      if(peek&&!narrow&&p>.27&&p<=.33&&!burst){ // phones skip it: the counters would land on the label and price
        burst=true;const bx=W/2+peek.loot[0]+2*tw*peek.s*.62,by=H/2+peek.loot[1]+4*tw*.03;
        // A small pop that hops back down beside the set; they fade out after a second so they never settle on the price.
        for(let i=0;i<8;i++)spill.drop(bx+(Math.random()-.5)*tw*.6,by,(Math.random()-.5)*200,-300-Math.random()*90);
        wake();
        setTimeout(()=>{if(burst)spill.clear();},1000); // clear() fades them out (CSS transition), so they vanish beside the set
      }
      drawLoot(performance.now());
      if(live||spill.busy())wake();
    }
  };
}

// Counters that fall out of the bag: a pool of images under the same physics as the closing playground.
function spiller(layer){
  const pool=[...layer.children].map(el=>({el,sq:true,r:0,x:0,y:0,vx:0,vy:0,a:0,va:0,held:false,on:false,at:0}));
  let W=0,H=0,last=0,acc=0;
  const active=()=>pool.filter(b=>b.on);
  return {
    size(){const r=(pool[0]?.el.offsetWidth||40)/2;for(const b of pool)b.r=r;},
    count:()=>active().length,
    busy:()=>pool.some(b=>b.on&&(Math.abs(b.vy)>1||Math.abs(b.vx)>1)),
    clear(){for(const b of pool)if(b.on){b.on=false;b.el.style.opacity=0;}},
    drop(x,y,vx,vy){
      const b=pool.find(q=>!q.on)||pool.reduce((a,q)=>q.at<a.at?q:a); // reuse the oldest when all are out
      Object.assign(b,{on:true,at:performance.now(),x,y,vx:Math.max(-900,Math.min(900,vx)),vy:Math.max(-1100,Math.min(200,vy)),a:(Math.random()-.5)*50,va:(Math.random()-.5)*240});
      b.el.style.opacity=1;
    },
    step(now,w,h){
      W=w;H=h;const dt=Math.min((now-(last||now))/1000,.05);last=now;acc+=dt;
      const list=active();
      while(acc>=STEP){if(list.length)simulate(list,W,H,STEP);acc-=STEP;}
      for(const b of list)b.el.style.transform=`translate3d(${(b.x-b.r).toFixed(1)}px,${(b.y-b.r).toFixed(1)}px,0) rotate(${b.a.toFixed(1)}deg)`;
    }
  };
}

// ---- Slogans --------------------------------------------------------------------------------
// Each phrase starts as an outline; as its line rises through the lower half of the screen its letters fill in order.
function slogans(page){
  const lines=[...page.querySelectorAll('.mx-slogan')].map(li=>({li,ch:[...li.querySelectorAll('.mx-ch')],on:-1}));
  if(!lines.length)return null;
  return {size(){},render(){
    for(const l of lines){const t=l.li.getBoundingClientRect().top,q=clamp((innerHeight*.9-t)/(innerHeight*.45)),n=Math.round(q*l.ch.length);
      if(n===l.on)continue;l.on=n;l.ch.forEach((c,i)=>c.classList.toggle('is-on',i<n));}
  }};
}

// ---- Strips --------------------------------------------------------------------------------
// The section is as tall as the sideways distance, its inner pin sticks under the nav and the
// native scroll position drives the slide. Without this the strip is a plain scroller (phones keep the shoot as one).
function strip(sec){
  const pin=sec.querySelector('.mx-hpin'),track=sec.querySelector('.mx-htrack'),bar=sec.querySelector('[data-bar]');
  const frames=[...track.children],view=track.parentElement; // the window the row slides in
  const lead=()=>parseFloat(getComputedStyle(sec,'::before').height)||0;
  let dist=0;
  sec.classList.add('is-pinned');
  track.removeAttribute('tabindex');
  // Tabbing to a tile scrolls the page to where the strip shows it.
  sec.addEventListener('focusin',e=>{const f=e.target.closest('.mx-frame');if(!f||!dist)return;
    const q=clamp((f.offsetLeft+f.offsetWidth/2-view.clientWidth/2)/dist),nav=parseFloat(getComputedStyle(sec).getPropertyValue('--mx-nav'))||0;
    scrollTo({top:sec.getBoundingClientRect().top+scrollY+lead()-nav+q*dist,behavior:'auto'});});
  const api={
    size(){dist=Math.max(0,track.scrollWidth-view.clientWidth);
      sec.style.height=`${lead()+pin.offsetHeight+dist+(parseFloat(getComputedStyle(sec).paddingBottom)||0)}px`;},
    render(navH){
      const top=sec.getBoundingClientRect().top+lead()-navH;
      const p=dist?clamp(-top/dist):0;
      track.style.transform=`translate3d(${(-p*dist).toFixed(1)}px,0,0)`;
      if(bar)bar.style.transform=`scaleX(${p.toFixed(4)})`;
      if(sec.getBoundingClientRect().top>innerHeight*.75)return;
      const edge=innerWidth*.92;
      for(const f of frames)if(!f.classList.contains('is-in')&&f.getBoundingClientRect().left<edge)f.classList.add('is-in');
    }
  };
  new ResizeObserver(()=>{api.size();}).observe(track);
  return api;
}

// ---- Playground ----------------------------------------------------------------------------
// Pieces under gravity, all treated as circles (drawn as upright rounded squares). A held piece follows the pointer with infinite mass, so it shoves
// the others; let go and it keeps its speed. Fixed 120 Hz steps; it only runs while in view.
const G=2600,BOUNCE=.38,STEP=1/120,MAXV=3200;
export function simulate(bodies,W,H,dt,rects=[]){
  for(const b of bodies){
    if(b.held){b.x=b.tx;b.y=b.ty;continue;} // its speed comes from the pointer
    b.vy+=G*dt;b.vx*=.999;b.x+=b.vx*dt;b.y+=b.vy*dt;b.a+=b.va*dt;b.va*=.995;
    if(b.y>H-b.r){b.y=H-b.r;if(b.vy>0)b.vy*=-BOUNCE;if(Math.abs(b.vy)<30)b.vy=0;b.vx*=.97;b.va=b.vx/b.r*57.3;
      if(b.sq){b.va*=.2;b.a+=(Math.round(b.a/360)*360-b.a)*.08;}} // a square counter settles upright so its number reads, instead of rolling
    if(b.x<b.r){b.x=b.r;b.vx=Math.abs(b.vx)*BOUNCE;}
    if(b.x>W-b.r){b.x=W-b.r;b.vx=-Math.abs(b.vx)*BOUNCE;}
  }
  for(let it=0;it<3;it++)for(let i=0;i<bodies.length;i++)for(let j=i+1;j<bodies.length;j++){
    const p=bodies[i],q=bodies[j],dx=q.x-p.x,dy=q.y-p.y,min=p.r+q.r,d2=dx*dx+dy*dy;
    if(d2>=min*min||d2===0)continue;
    const d=Math.sqrt(d2),nx=dx/d,ny=dy/d,wp=p.held?0:1,wq=q.held?0:1,w=wp+wq;
    if(!w)continue;
    const over=min-d;p.x-=nx*over*wp/w;p.y-=ny*over*wp/w;q.x+=nx*over*wq/w;q.y+=ny*over*wq/w;
    const rv=(q.vx-p.vx)*nx+(q.vy-p.vy)*ny;
    if(rv<0){const J=-(1+BOUNCE)*rv/w;p.vx-=J*nx*wp;p.vy-=J*ny*wp;q.vx+=J*nx*wq;q.vy+=J*ny*wq;
      const tv=(q.vx-p.vx)*-ny+(q.vy-p.vy)*nx;p.va-=tv*.15*wp;q.va+=tv*.15*wq;}
  }
  for(const b of bodies){const v=Math.hypot(b.vx,b.vy);if(v>MAXV){b.vx*=MAXV/v;b.vy*=MAXV/v;}
    if(!b.held){b.x=Math.min(Math.max(b.x,b.r),W-b.r);b.y=Math.min(b.y,H-b.r);}} // collisions may push a piece into a wall
  // Fixed rectangles (the CTA button): push a piece out along the nearest edge and bounce it off.
  for(const b of bodies)if(!b.held)for(const k of rects){
    const cx=Math.min(Math.max(b.x,k.x),k.x+k.w),cy=Math.min(Math.max(b.y,k.y),k.y+k.h);
    let nx=b.x-cx,ny=b.y-cy,d=Math.hypot(nx,ny);
    if(d>=b.r)continue;
    if(d){nx/=d;ny/=d;b.x=cx+nx*b.r;b.y=cy+ny*b.r;}
    else{const l=b.x-k.x,r=k.x+k.w-b.x,t=b.y-k.y,u=k.y+k.h-b.y,m=Math.min(l,r,t,u); // centre inside: leave by the closest side
      [nx,ny]=m===t?[0,-1]:m===u?[0,1]:m===l?[-1,0]:[1,0];
      if(nx)b.x=nx<0?k.x-b.r:k.x+k.w+b.r;else b.y=ny<0?k.y-b.r:k.y+k.h+b.r;}
    const vn=b.vx*nx+b.vy*ny;if(vn<0){b.vx-=(1+BOUNCE)*vn*nx;b.vy-=(1+BOUNCE)*vn*ny;}
  }
}
function playground(page){
  const sec=page.querySelector('.mx-close'),list=sec?.querySelector('[data-play]');
  if(!list)return;
  sec.classList.add('is-physics');
  const cta=sec.querySelector('.mx-cta'),rects=[];
  const bodies=[...list.children].map(el=>({el,sq:el.classList.contains('mx-body--co'),r:0,x:0,y:0,vx:0,vy:0,a:0,va:0,held:false,tx:0,ty:0}));
  let W=0,H=0,running=false,started=false,last=0,acc=0;
  // The mouse itself is an invisible held piece: passing over the pile shoves it, no click needed.
  const hand={hand:true,held:false,r:0,x:0,y:0,tx:0,ty:0,vx:0,vy:0,a:0,va:0};
  let hx=0,hy=0,ht=0;
  const listAt=e=>{const r=list.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top];};
  sec.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const [x,y]=listAt(e),dt=Math.max(e.timeStamp-ht,8)/1000;
    if(hand.held){hand.vx=(x-hx)/dt;hand.vy=(y-hy)/dt;}hand.held=true;hand.tx=x;hand.ty=y;hx=x;hy=y;ht=e.timeStamp;});
  sec.addEventListener('pointerleave',()=>{hand.held=false;});
  // shortcut: the square lô tô counters collide as circles of half their side, so corners can overlap in the air; swap in box collision if it shows.
  const measure=()=>{W=list.clientWidth;H=list.clientHeight;hand.r=Math.max(18,W*.015);
    if(cta){const l=list.getBoundingClientRect(),c=cta.getBoundingClientRect();rects[0]={x:c.left-l.left,y:c.top-l.top,w:c.width,h:c.height};}
    for(const b of bodies){b.r=b.el.offsetWidth/2;b.x=Math.min(Math.max(b.x,b.r),W-b.r);b.y=Math.min(b.y,H-b.r);}};
  // Drawn upright, never spun: they are lô tô counters, their faces should read.
  const draw=()=>{for(const b of bodies)b.el.style.transform=`translate3d(${(b.x-b.r).toFixed(1)}px,${(b.y-b.r).toFixed(1)}px,0)`;};
  // On phones (narrow pile or a wide button) pieces start under the button, or they fall through the words and pile on it.
  const drop=()=>{const k=rects[0],y0=k&&(k.w>W*.5||W<640)?k.y+k.h:0;
    bodies.forEach((b,i)=>{b.x=b.r+Math.random()*(W-2*b.r);b.y=y0?y0+b.r+Math.random()*(H-y0-2*b.r):-b.r-i*b.r*.9-Math.random()*H*.4;b.vx=(Math.random()-.5)*200;});};
  const frame=now=>{if(!running)return;
    acc+=Math.min((now-last)/1000,.05);last=now;
    const live=hand.held&&!bodies.some(b=>b.held)?[...bodies,hand]:bodies; // a drag in progress takes over from the hover
    while(acc>=STEP){simulate(live,W,H,STEP,rects);acc-=STEP;}
    hand.vx*=.7;hand.vy*=.7; // a still mouse stops pushing
    draw();requestAnimationFrame(frame);};
  measure();draw();
  new IntersectionObserver(([e])=>{
    if(e.isIntersecting&&!running){if(!started){started=true;measure();drop();}running=true;last=performance.now();requestAnimationFrame(frame);}
    else if(!e.isIntersecting)running=false;
  },{threshold:.15}).observe(sec);
  addEventListener('resize',measure);
  for(const b of bodies){
    let ox=0,oy=0,lx=0,ly=0,lt=0;
    const at=e=>{const r=list.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top];};
    b.el.addEventListener('pointerdown',e=>{e.preventDefault();b.el.setPointerCapture(e.pointerId);const [x,y]=at(e);ox=x-b.x;oy=y-b.y;b.tx=b.x;b.ty=b.y;b.vx=b.vy=0;lx=x;ly=y;lt=e.timeStamp;b.held=true;b.el.classList.add('is-held');});
    b.el.addEventListener('pointermove',e=>{if(!b.held)return;const [x,y]=at(e),dt=Math.max(e.timeStamp-lt,8)/1000;
      b.vx=lerp(b.vx,(x-lx)/dt,.5);b.vy=lerp(b.vy,(y-ly)/dt,.5);lx=x;ly=y;lt=e.timeStamp;b.tx=Math.min(Math.max(x-ox,b.r),W-b.r);b.ty=Math.min(y-oy,H-b.r);});
    const release=()=>{if(!b.held)return;b.held=false;b.el.classList.remove('is-held');};
    b.el.addEventListener('pointerup',release);b.el.addEventListener('pointercancel',release);
  }
}
