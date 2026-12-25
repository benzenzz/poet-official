import {merch as m} from '../data/merch.mjs';
import {esc} from './site-templates.mjs';

const dims={'loi-ngo-card-text':[410,250],'loi-ngo-card-red':[410,250],'guide-trifold-howto-bright':[640,477],'box-front':[1600,1195],'combo-lineup':[1200,1928],'lixi-with-note':[1800,1214],'lixi-five-flat':[1600,1195],'lo-to-tickets':[1800,1271],'bag-and-numbers-white':[1600,1127],'combo-loi-ngo':[1800,1333],'guide-trifold':[1800,605],'photo-friends-lo-to':[1400,1750],'photo-table-play':[1400,1750],'photo-street-table':[1600,1066],'photo-street-lion':[1600,1064],'poster-cover':[1200,1500],'poster-li-xi-hoi':[1200,1500],'poster-lo-to':[1200,1499],'poster-combo':[1200,1500],'lixi-note-tall':[352,760],'lo-to-bag-clean':[800,378]};
const src=(base,name)=>`${base}assets/merch/${name}.webp`;
const img=(base,name,alt,cls='',eager=false)=>{const [w,h]=dims[name]||(name.startsWith('lixi-env-')?[440,1005]:name.startsWith('lixi-note-')?[339,761]:name.startsWith('ve-lo-to-')?[420,558]:name.endsWith('-square')?[1200,1200]:[640,640]);return `<img class="${cls}" src="${src(base,name)}" width="${w}" height="${h}" alt="${esc(alt)}" decoding="async"${eager?' fetchpriority="high"':' loading="lazy"'} draggable="false">`;};
const ext=`href="${m.preorderUrl}" target="_blank" rel="noopener noreferrer"`;
const newTab='<span class="sr-only"> (mở bài pre-order trên Facebook)</span>';
const face=(base,cls,tex='')=>`<span class="mx-face ${cls}"${tex?` style="background-image:url(${src(base,tex)})"`:''}></span>`;

// The 3D box, built like the real one: a red sleeve open at both ends and a green tray with the
// lô tô set inside that slides out sideways. Faces are cut from the flat mockup (assets/merch/box3d-*);
// motion/merch.mjs turns the box and pulls the tray.
function box(base){
  return `<div class="mx-box" aria-hidden="true">
    <span class="mx-tray">${face(base,'mx-f-tray-bottom')}${face(base,'mx-f-floor','box3d-tray-inside')}
      ${face(base,'mx-f-wall mx-f-front')}${face(base,'mx-f-wall mx-f-back')}${face(base,'mx-f-wall mx-f-left')}${face(base,'mx-f-wall mx-f-right')}</span>
    ${face(base,'mx-f-top','box3d-lid-top')}${face(base,'mx-f-bottom','box3d-sleeve-bottom')}${face(base,'mx-f-side mx-f-front')}${face(base,'mx-f-side mx-f-back')}
  </div>`;
}

// Chapters 0–2 in one pinned stage: the shoot photo with the name over it, then the whole combo while the box
// turns behind its cover line; the five Hội envelopes rise from behind it and leave, then it opens on the lô tô set.
// Without the pin (no script, reduced motion) each layer is a plain block in reading order and the box is its photo.
function stage(base){
  const l=m.loTo,x=m.liXi,c=m.combo;
  return `<section class="mx-stage" data-stage aria-labelledby="mx-title">
  <div class="mx-stage-pin">
    <header class="mx-hero" data-layer="hero">
      <picture class="mx-hero-bg"><source media="(orientation: portrait)" srcset="${src(base,'hero-expand-narrow')}" width="900" height="768"><source media="(min-aspect-ratio: 2/1)" srcset="${src(base,'hero-expand-stage-1440')} 1440w, ${src(base,'hero-expand-stage-2400')} 2400w" sizes="100vw" width="2400" height="952"><img src="${src(base,'hero-expand-room-2400')}" srcset="${src(base,'hero-expand-room-1440')} 1440w, ${src(base,'hero-expand-room-2400')} 2400w" sizes="100vw" width="2400" height="1438" alt="Sáu bạn trẻ trước cửa một căn nhà cũ cầm bao lì xì, vé lô tô và sổ nhỏ, một bạn đội đầu lân; hộp “Gọi Tết xưa về” đặt trên hai chồng két nước vàng." fetchpriority="high" decoding="async"></picture>
      <h1 id="mx-title"><img class="mx-t" src="${base}assets/editorial/hoi-cho-mui-xuan-typo.webp" width="800" height="968" alt="${m.title}" decoding="async"></h1>
      <div class="mx-hero-foot"><div><p class="mx-lead">${m.leadIntro}<br>${m.lead}</p><p class="mx-sub">${m.sub}</p></div>
        <div class="mx-prices-wrap"><ul class="mx-prices" aria-label="Giá các món">${m.prices.map(([n,p,id])=>`<li><a href="#${id}"><span>${n}</span><strong>${p}</strong></a></li>`).join('')}</ul><a class="mx-cta" href="${m.preorderUrl}" target="_blank" rel="noopener noreferrer">${m.close.cta}<span class="sr-only"> (mở bài pre-order trên Facebook)</span></a></div></div>
    </header>
    <div class="mx-copy mx-copy--a" data-layer="a" id="combo">
      <p class="mx-display mx-display--combo" aria-hidden="true"><span>${c.words[0]}</span> <span><span>${c.words[1]}</span> <span>${c.words[2]}</span></span></p>
      <div class="mx-copy-foot"><h2>${c.name}</h2><p class="mx-copy-text">${c.note}</p></div>
      <p class="mx-price"><span class="sr-only">Giá: </span>${c.price}</p>
      <p class="mx-parts">Gồm <span>${c.parts[0]}</span> + <span>${c.parts[1]}</span></p>
    </div>
    <div class="mx-copy mx-copy--b" data-layer="b" id="lo-to">
      <h2>${l.name.replace(/Mùi\sXuân$/,'<em>$&</em>')}</h2><p class="mx-price"><span class="sr-only">Giá: </span>${l.price}</p>
      <ul class="mx-inside">${l.inside.map(([t,d])=>`<li><strong>${t}</strong><span>${d}</span></li>`).join('')}</ul>
    </div>
    <div class="mx-copy mx-copy--c" data-layer="c" id="li-xi">
      <h2>${x.name.replace(/Hội$/,'<em>$&</em>')}</h2><p class="mx-price"><span class="sr-only">Giá: </span>${x.price}</p>
      <ul class="mx-inside">${x.inside.map(([t,d])=>`<li><strong>${t}</strong><span>${d}</span></li>`).join('')}</ul>
    </div>
    <div class="mx-scene">
      <div class="mx-world">
        ${box(base)}
        <figure class="mx-box-photo">${img(base,'box-front','Hộp lô tô đỏ “Gọi Tết xưa về” cạnh hộp mở có túi vải và sổ nhỏ.','mx-cut')}</figure>
        <ul class="mx-envelopes" aria-label="Năm bao lì xì trong Set Lì Xì Hội">${x.envelopes.map(e=>`<li class="mx-env"><a ${ext}>
          ${img(base,`lixi-note-${e.color}-tall`,'','mx-env-note')}${img(base,`lixi-env-${e.color}`,'','mx-env-art')}<span class="sr-only">${e.name}</span>${newTab}</a></li>`).join('')}</ul>
        <ul class="mx-loot" aria-hidden="true">${m.tickets.map(c=>`<li class="mx-loot-item mx-ticket">${img(base,`ve-lo-to-${c}-print`,'')}</li>`).join('')}<li class="mx-loot-item mx-bag" data-bag>${img(base,'lo-to-bag-clean','')}</li></ul>
        <span class="mx-peek mx-peek-card" aria-hidden="true">${img(base,'loi-ngo-card-red','')}${img(base,'loi-ngo-card-text','','mx-peek-back')}</span><span class="mx-peek mx-peek-book" aria-hidden="true">${img(base,'guide-trifold-howto-bright','')}</span>
      </div>
    </div>
    <div class="mx-spill" aria-hidden="true" data-spill>${m.counters.concat(m.counters).map(n=>`<img src="${src(base,`co-lo-to-${n}`)}" alt="" draggable="false" decoding="async">`).join('')}</div>
  </div>
</section>`;
}

// A sideways chapter: motion/merch.mjs pins it and the page scroll slides the track. Without the pin it is a plain horizontal scroller.
const hscroll=(cls,label,items,bar=true,head='',cover='')=>{const track=`<ol class="mx-htrack" tabindex="0">${items}</ol>`;return `<section class="mx-h ${cls}" ${label} data-strip>
  <div class="mx-hpin">${head}
    ${cover?`<figure class="mx-cover">${cover}</figure><div class="mx-hview">${track}</div>`:track}
    ${bar?'<div class="mx-hbar" aria-hidden="true"><span data-bar></span></div>':''}
  </div>
</section>`;};

// Chapter 3: the nine scents.
function story(base){
  const frames=m.scents.map(s=>`<li class="mx-frame mx-scent"><span class="mx-scent-media">${img(base,s.art,'','mx-scent-art')}</span><h3>${s.name}</h3><p>${s.scent}</p></li>`).join('');
  return hscroll('mx-story','id="chin-mui" aria-labelledby="chin-mui-title"',`<li class="mx-frame mx-story-intro"><h2 id="chin-mui-title">${m.scentsTitle.replace(/^9\smùi/,'<em>$&</em>')}</h2><p>${m.scentsIntro}</p></li>${frames}`);
}

// The five phrases printed on the Hội envelopes, set large, each beside its envelope.
function slogans(base){
  return `<section class="mx-slogans" aria-labelledby="nam-loi-chuc"><div class="mx-slogans-intro"><h2 id="nam-loi-chuc">${m.slogansTitle.replace(/^5 lì xì,/,'<em>$&</em>')}</h2><p>${m.slogansIntro}</p></div>
  <ul>${m.liXi.envelopes.map(e=>`<li class="mx-slogan mx-slogan--${e.color}" data-reveal><span class="mx-slogan-env">${img(base,`lixi-note-${e.color}-tall`,'').replace('class=""','class="mx-env-note"')}${img(base,`lixi-env-${e.color}`,'').replace('class=""','class="mx-env-art"')}</span><div class="mx-slogan-copy"><p class="mx-slogan-name"><span class="sr-only">${e.name}</span><span aria-hidden="true">${e.name.split(' ').map(wd=>`<span class="mx-word">${[...wd].map(ch=>`<span class="mx-ch">${ch}</span>`).join('')}</span>`).join(' ')}</span></p><p class="mx-slogan-wish">${e.wish}</p></div></li>`).join('')}</ul>
</section>`;
}

// Chapter 4: the campaign shoot, photos and posters only, large and sideways. No visible title by request.
function shoot(base){
  return hscroll('mx-shoot',`aria-label="${m.shootLabel}"`,m.shoot.map(([name,alt])=>`<li class="mx-frame mx-shot">${img(base,name,alt)}</li>`).join(''),false,'',img(base,...m.shootCover));
}

// Chapter 5: the shop window, sideways. Every tile opens the pre-order post.
function collection(base){
  const c=m.collection;
  const tiles=c.items.map(([name,title,note,alt])=>{
    const price=/k$/.test(note)?`<strong class="mx-item-price"><span class="sr-only">Giá: </span>${note}</strong>`:note?`<span class="mx-item-note">${note}</span>`:'';
    const extra='';
    return `<li class="mx-frame mx-item"><a ${ext}>
    <span class="mx-item-media">${img(base,`${name}-square`,alt)}</span>
    <span class="mx-item-cap"><span class="mx-item-name">${title}${extra}</span>${price}<span class="mx-item-go" aria-hidden="true">↗</span></span>${newTab}</a></li>`;}).join('');
  return hscroll('mx-collection','id="bo-suu-tap" aria-labelledby="bo-suu-tap-title"',tiles,true,`<div class="mx-collection-head"><h2 id="bo-suu-tap-title">${c.title}</h2><p class="mx-date">${m.preorder}</p></div>`);
}

// Close: the concept's closing words over a playground of the nine scents and the lô tô counters. motion/merch.mjs gives them
// gravity; grab one and throw it into the others. Without it they sit in a row.
const tones=['red','yellow','green','pink'];
function close(base){
  const bodies=[...m.scents.map((s,i)=>`<li class="mx-body mx-body--art mx-tone--${tones[i%tones.length]}"><img src="${src(base,s.art)}" alt="" draggable="false" loading="lazy" decoding="async"></li>`),
    ...m.counters.map(n=>`<li class="mx-body mx-body--co"><img src="${src(base,`co-lo-to-${n}`)}" alt="" draggable="false" loading="lazy" decoding="async"></li>`)];
  return `<section class="mx-close" aria-label="Lời chào cuối">
  <div class="mx-close-copy"><p class="mx-close-kicker">${m.title}</p><p class="mx-close-line">${m.close.tagline}</p><p class="mx-close-text">${m.close.text}</p><a class="mx-cta" ${ext}>${m.close.cta}<span aria-hidden="true">↗</span>${newTab}</a></div>
  <ul class="mx-play" aria-hidden="true" data-play>${bodies.join('')}</ul>
</section>`;
}

export function merchPage(base){
  return `<link rel="stylesheet" href="${base}merch.css?v=combo-peek-17"><div class="mx-page">${stage(base)}${story(base)}${slogans(base)}${shoot(base)}${collection(base)}${close(base)}</div>`;
}
