import {merch as m} from '../data/merch.mjs';
import {esc} from './site-templates.mjs';

const dims={'box-front':[1600,1195],'combo-lineup':[1200,1928],'lixi-with-note':[1800,1214],'lixi-five-flat':[1600,1195],'lo-to-tickets':[1800,1271],'bag-and-numbers':[1600,1127],'guide-booklets':[1800,1235],'photo-friends-lo-to':[1400,1750],'photo-table-play':[1400,1750],'photo-street-table':[1600,1066],'photo-street-lion':[1600,1064],'poster-li-xi-hoi':[1200,1500],'poster-lo-to':[1200,1499],'poster-combo':[1200,1500],'lixi-note-tall':[352,760],'lo-to-bag':[700,350]};
const src=(base,name)=>`${base}assets/merch/${name}.webp`;
const img=(base,name,alt,cls='',eager=false)=>{const [w,h]=dims[name]||(name.startsWith('lixi-env-')?[440,1005]:name.startsWith('ve-lo-to-')?[420,558]:name.endsWith('-square')?[1200,1200]:[640,640]);return `<img class="${cls}" src="${src(base,name)}" width="${w}" height="${h}" alt="${esc(alt)}" decoding="async"${eager?' fetchpriority="high"':' loading="lazy"'} draggable="false">`;};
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
    ${face(base,'mx-f-top','box3d-lid-top')}${face(base,'mx-f-bottom','box3d-bottom')}${face(base,'mx-f-side mx-f-front')}${face(base,'mx-f-side mx-f-back')}
  </div>`;
}

// Chapters 0–2 in one pinned stage: the shoot photo with the name over it, then the whole combo while the box
// turns behind its cover line; it opens, the five Hội envelopes rise out and leave, then the lô tô set alone.
// Without the pin (no script, reduced motion) each layer is a plain block in reading order and the box is its photo.
function stage(base){
  const l=m.loTo,x=m.liXi,c=m.combo,w=m.boxLine.split(' ');
  return `<section class="mx-stage" data-stage aria-labelledby="mx-title">
  <div class="mx-stage-pin">
    <header class="mx-hero" data-layer="hero">
      <picture class="mx-hero-bg"><source media="(orientation: portrait)" srcset="${src(base,'hero-poster-narrow')}" width="900" height="760"><img src="${src(base,'hero-poster-wide-2400')}" srcset="${src(base,'hero-poster-wide-1440')} 1440w, ${src(base,'hero-poster-wide-2400')} 2400w" sizes="100vw" width="2400" height="1445" alt="Sáu bạn trẻ trước cửa một căn nhà cũ cầm bao lì xì, vé lô tô và sổ nhỏ, một bạn đội đầu lân; hộp “Gọi Tết xưa về” đặt trên hai chồng két nước vàng." fetchpriority="high" decoding="async"></picture>
      <h1 id="mx-title">${m.title.split(' ').map((wd,i)=>`<span class="mx-t${i%2?' mx-t--s':''}">${wd}</span>`).join(' ')}</h1>
      <div class="mx-hero-foot"><div><p class="mx-lead">${m.lead}</p><p class="mx-sub">${m.sub}</p></div>
        <ul class="mx-prices" aria-label="Giá các món">${m.prices.map(([n,p,id])=>`<li><a href="#${id}"><span>${n}</span><strong>${p}</strong></a></li>`).join('')}</ul>
        <p class="mx-date">${m.preorder}</p></div>
    </header>
    <div class="mx-copy mx-copy--a" data-layer="a" id="combo">
      <p class="mx-display" aria-hidden="true"><span>${w[0]} ${w[1]}</span> <span><span>${w[2]}</span> <span>${w[3]}</span></span></p>
      <div class="mx-copy-foot"><h2>${c.name}</h2><p class="mx-copy-text">${c.note}</p></div>
      <p class="mx-price"><span class="sr-only">Giá: </span>${c.price}</p>
    </div>
    <div class="mx-copy mx-copy--b" data-layer="b">
      <h3>${m.insideTitle}</h3>
      <ul class="mx-inside">${l.inside.map(([t,d])=>`<li><strong>${t}</strong><span>${d}</span></li>`).join('')}</ul>
    </div>
    <div class="mx-copy mx-copy--c" data-layer="c" id="li-xi">
      <h2>${x.name}</h2><p class="mx-price"><span class="sr-only">Giá: </span>${x.price}</p>
      <p class="mx-verse">${x.verse.join('<br>')}</p>
    </div>
    <div class="mx-copy mx-copy--d" data-layer="d" id="lo-to">
      <div class="mx-copy-foot"><h2>${l.name}</h2><p class="mx-copy-text">${l.text}</p></div>
      <p class="mx-price"><span class="sr-only">Giá: </span>${l.price}</p>
    </div>
    <div class="mx-scene">
      <div class="mx-world">
        ${box(base)}
        <figure class="mx-box-photo">${img(base,'box-front','Hộp lô tô đỏ “Gọi Tết xưa về” cạnh hộp mở có túi vải và sổ nhỏ.','mx-cut')}</figure>
        <ul class="mx-envelopes" aria-label="Năm bao lì xì trong Set Lì Xì Hội">${x.envelopes.map(e=>`<li class="mx-env"><a ${ext}>
          ${img(base,'lixi-note-tall','','mx-env-note')}${img(base,`lixi-env-${e.color}`,'','mx-env-art')}<span class="sr-only">${e.name}</span>${newTab}</a></li>`).join('')}</ul>
        <ul class="mx-loot" aria-hidden="true">${m.tickets.map(c=>`<li class="mx-loot-item mx-ticket">${img(base,`ve-lo-to-${c}`,'')}</li>`).join('')}<li class="mx-loot-item mx-bag" data-bag>${img(base,'lo-to-bag','')}</li></ul>
      </div>
    </div>
    <div class="mx-spill" aria-hidden="true" data-spill>${m.counters.concat(m.counters).map(n=>`<img src="${src(base,`co-lo-to-${n}`)}" alt="" draggable="false" decoding="async">`).join('')}</div>
  </div>
</section>`;
}

// A sideways chapter: motion/merch.mjs pins it and the page scroll slides the track. Without the pin it is a plain horizontal scroller.
const hscroll=(cls,label,items,bar=true,head='')=>`<section class="mx-h ${cls}" ${label} data-strip>
  <div class="mx-hpin">${head}
    <ol class="mx-htrack" tabindex="0">${items}</ol>
    ${bar?'<div class="mx-hbar" aria-hidden="true"><span data-bar></span></div>':''}
  </div>
</section>`;

// Chapter 3: the nine scents.
function story(base){
  const frames=m.scents.map(s=>`<li class="mx-frame mx-scent"><span class="mx-scent-media">${img(base,s.art,'','mx-scent-art')}</span><h3>${s.name}</h3><p>${s.scent}</p></li>`).join('');
  return hscroll('mx-story','id="chin-mui" aria-labelledby="chin-mui-title"',`<li class="mx-frame mx-story-intro"><h2 id="chin-mui-title">${m.scentsTitle}</h2><p>${m.scentsIntro}</p></li>${frames}`);
}

// The five phrases printed on the Hội envelopes, set large, each beside its envelope.
function slogans(base){
  return `<section class="mx-slogans" aria-label="Năm câu trên bao lì xì Hội">
  <ul>${m.liXi.envelopes.map(e=>`<li class="mx-slogan mx-slogan--${e.color}" data-reveal>${img(base,`lixi-env-${e.color}`,'')}<p><span class="sr-only">${e.name}</span><span aria-hidden="true">${e.name.split(' ').map(wd=>`<span class="mx-word">${[...wd].map(ch=>`<span class="mx-ch">${ch}</span>`).join('')}</span>`).join(' ')}</span></p></li>`).join('')}</ul>
</section>`;
}

// Chapter 4: the campaign shoot, photos and posters only, large and sideways. No visible title by request.
function shoot(base){
  return hscroll('mx-shoot',`aria-label="${m.shootLabel}"`,m.shoot.map(([name,alt])=>`<li class="mx-frame mx-shot">${img(base,name,alt)}</li>`).join(''),false);
}

// Chapter 5: the shop window, sideways. Every tile opens the pre-order post.
function collection(base){
  const c=m.collection;
  const tiles=c.items.map(([name,title,note,alt])=>{
    const price=/k$/.test(note)?`<strong class="mx-item-price"><span class="sr-only">Giá: </span>${note}</strong>`:note?`<span class="mx-item-note">${note}</span>`:'';
    const extra=name==='combo-lineup'?`<span class="mx-item-sub">${c.comboNote}</span>`:'';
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
  <div class="mx-close-copy"><p class="mx-close-kicker">${m.title}</p><p class="mx-close-line">${m.close.tagline}</p><p class="mx-close-text">${m.close.text}</p><a class="mx-cta" ${ext}>${m.preorder}<span aria-hidden="true">↗</span>${newTab}</a></div>
  <ul class="mx-play" aria-hidden="true" data-play>${bodies.join('')}</ul>
</section>`;
}

export function merchPage(base){
  return `<link rel="stylesheet" href="${base}merch.css?v=mx-38"><div class="mx-page">${stage(base)}${story(base)}${slogans(base)}${shoot(base)}${collection(base)}${close(base)}</div>`;
}
