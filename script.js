'use strict';
const select = s => document.querySelector(s);
const stage = select('#stage');
const music = select('#music');
const sound = select('#sound');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const data = {
  name: 'Yo',
  year: '2027',
  signature: '- Lonard',
  letter: `Para nimo po yo,

I don't think words will ever be enough to explain how much I love you, but I hope this letter gives you an idea of how much you mean to me. I want you to know how thankful I am to have you in my life. Your presence, your smile, your voice, and even the little things you do mean so much to me. You have become someone I truly treasure, someone whose happiness matters to me, and someone I never want to make feel unimportant. I know I'm not always easy to understand. Sometimes, I get too sensitive, overthink things, or struggle to explain what I feel. There are times when my emotions get the best of me, but please know that I never intend to make things difficult for you. It's simply because I love you, and because you matter to me, everything involving you means a lot to my heart. I show you these sides of me because I trust you enough to let you see the parts of myself that I don't usually show to other people. I hope you never feel that you have to carry my feelings as a responsibility. I just want to be comfortable enough with you to be myself, even on days when I'm not at my best.

More than anything, I want to thank you for staying. Thank you for choosing to stay despite everything you've seen and witnessed about me. You've seen my flaws, my struggles, my sensitive side, and even the moments when I don't know how to handle my own feelings. You've been there through the problems, misunderstandings, and difficult days, yet you're still here. I hope you know how much that means to me. I know that loving someone isn't always easy, and I know there may have been times when I tested your patience without even realizing it. That's why I never want to take your love and presence for granted. Thank you for being patient with me, for trying to understand me, and for accepting me even when I have a hard time understanding myself. Please know that I also want to be there for you. You don't always have to be strong around me. You can have bad days, feel tired, share your worries, and show me the parts of yourself that you don't always show to others. I want to be someone you can lean on, someone you can talk to without fear of being judged, and someone who makes you feel loved and appreciated. I may not always get things right, but I want to keep learning how to love you better because you deserve that kind of love, too.

I don't expect us to be perfect, and I know that not every day will be easy. What I hope is that we continue to understand each other, learn from our mistakes, and choose each other even when things get difficult. I cannot promise that I'll never make mistakes, but I can promise that my love for you is real and that my intentions will always come from a sincere place. I want to make you happy, support you, celebrate your achievements, and be beside you through whatever life brings. I hope you never doubt how important you are to me because you are someone I genuinely don't want to lose. I'm grateful that our paths crossed and that I get to call you mine. And lastly, I just want you to know how much I miss you. I miss your presence, your voice, your hugs, and all those little moments when I get to be close to you. Sometimes, I wish I could simply be beside you, hold your hand, hug you, and forget about everything else for a while. I wish I could tell you all these things while looking at you instead of writing them down. Until then, I hope you always remember that someone here loves you so much and is always looking forward to seeing you again. Thank you for staying, thank you for being you, and thank you for being someone I get to love. I love you so much, and I miss you more than you know.

- Lonard`,
  photos: [],
  video: null,
  track: 'assets/Tahan-browser.mp3',
  title: 'Tahan',
  dedication: 'Tahan — Carl Timbol',
  ...window.memoryFiles,
  ...JSON.parse(select('#settings').textContent)
};
const escapeText = s => String(s).replace(/[&<>"']/g, c => ({
  '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
})[c]);
const nameText = () => escapeText(data.name);
const icons = {
  back: 'M20 12H4m7-7-7 7 7 7',
  next: 'M4 12h16M13 5l7 7-7 7',
  play: 'M7 4v16l13-8z',
  pause: 'M8 5v14M16 5v14',
  grid: 'M4 4h6v6H4zm10 0h6v6h-6zM4 14h6v6H4zm10 0h6v6h-6z',
  tap: 'M9 11V4a1.8 1.8 0 0 1 3.6 0v6l1-.4q1.4-.4 2.3 1l.9-.1q1.3 0 2 1.4 2 0 2 2.1l-.7 4a5 5 0 0 1-5 4h-3q-2.6 0-4.1-2.1L3.4 14Q2 12 4 11.2q1-.4 2 .4l3 2.3z',
  repeat: 'M3 10a9 9 0 1 1 2 8M3 4v6h6'
};
const icon = id => `<svg aria-hidden="true" viewBox="0 0 24 24" class="icon icon-${id}"><path d="${icons[id]}"/></svg>`;
const star = 'M0 -10Q1.2 -1.3 7 0Q1.2 1.3 0 10Q-1.2 1.3 -7 0Q-1.2 -1.3 0 -10Z';
const repeat = (n, fn) => Array.from({length:n}, (_,i)=>fn(i)).join('');
const heart = 'M0 25C-9 16-31 3-25-13C-20-26-6-24 0-14C6-24 20-26 25-13C31 3 9 16 0 25Z';
const sparkle = (x,y,r) => `<path d="${star}" transform="translate(${x} ${y}) scale(${r/10})" fill="#ffe9a4"/>`;

function envelope() {
  const addressee=data.name==='Yo'?'My Yo':data.name;
  const corner = `<path d="M0 35V0H38M0 17Q7 5 20 0M0 26Q20 7 28 0" fill="none" stroke="url(#foil)" stroke-width="1.6"/>
    ${sparkle(17,17,8)}<circle cx="30" cy="11" r="2" fill="#f4c76e"/><circle cx="10" cy="32" r="2" fill="#f4c76e"/>`;
  return `<svg class="envelope" aria-hidden="true" viewBox="0 0 600 384">
    <defs>
      <linearGradient id="red" x2=".35" y2="1">
        <stop stop-color="#fa4440"/><stop offset=".33" stop-color="#d91422"/><stop offset=".7" stop-color="#ba0719"/><stop offset="1" stop-color="#81091a"/>
      </linearGradient>
      <linearGradient id="paper" x2=".14" y2="1">
        <stop stop-color="#ff594a"/><stop offset=".09" stop-color="#f53832"/><stop offset=".61" stop-color="#d0111f"/><stop offset="1" stop-color="#950317"/>
      </linearGradient>
      <linearGradient id="base" x2=".75" y2=".8">
        <stop stop-color="#8b0517"/><stop offset=".42" stop-color="#ef2930"/><stop offset="1" stop-color="#ac061a"/>
      </linearGradient>
      <linearGradient id="foil" x1="0" x2="1" y1=".3" y2=".7">
        <stop stop-color="#ffde87"/><stop offset=".22" stop-color="#ca8127"/><stop offset=".42" stop-color="#fff4ad"/><stop offset=".68" stop-color="#edac46"/><stop offset=".9" stop-color="#ffef96"/><stop offset="1" stop-color="#ae5b13"/>
      </linearGradient>
      <radialGradient id="wax" cx=".35" cy=".15" r=".84">
        <stop stop-color="#ff775c"/><stop offset=".18" stop-color="#ee2922"/><stop offset=".62" stop-color="#b5080f"/><stop offset="1" stop-color="#620112"/>
      </radialGradient>
      <filter id="grain" x="0%" y="0%" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency=".58" numOctaves="3" stitchTiles="stitch"/>
        <feColorMatrix type="saturate" values="0"/>
        <feComposite in2="SourceGraphic" operator="in"/>
      </filter>
      <g id="corn">${corner}</g>
    </defs>
    <!-- The inner face hinges up behind the stationery. The outer face stays on the pocket side. -->
    <g class="flap-lining">
      <path d="M1 4H599L323 -226Q300 -244 277 -226Z" fill="url(#red)" stroke="#ff736a" stroke-width="2"/>
      <path d="M18 0L300 -221 582 0" fill="none" stroke="url(#foil)" stroke-width="3"/>
    </g>
    <rect width="600" height="384" rx="9" fill="#7d0210"/>
    <g class="note">
      <rect x="26" y="18" width="548" height="340" rx="6" fill="#fff1d2"/>
      <rect x="39" y="31" width="522" height="314" rx="4" stroke="#cd9c58" stroke-width="2" fill="none"/>
      <path transform="translate(300 81)" fill="#bc1826" d="${heart}"/>
      <text x="300" y="239" text-anchor="middle" fill="#872734" font-family="Vibes, cursive" font-size="${Math.min(59,810/(addressee.length+4))}">For ${escapeText(addressee)}</text>
      <path d="M119 276H481M119 301H380" stroke="#d5b488" stroke-width="4"/>
    </g>
    <path d="M2 4L300 227 598 4V379H2Z" fill="url(#red)" stroke="#ff6e54" stroke-width="2"/>
    <path d="M1 376L273 168Q300 148 327 168L599 376Q599 383 590 383H10Q1 383 1 376Z" fill="url(#base)" stroke="#940215" stroke-width="3"/>
    <path d="M4 377L273 170Q300 150 327 170L596 377" stroke="#ff7561" fill="none" stroke-width="2"/>
    <path d="M15 20V369H585V20" stroke="url(#foil)" stroke-width="2" fill="none"/>
    <use href="#corn" transform="translate(23 361) scale(1 -1)"/><use href="#corn" transform="translate(577 361) scale(-1 -1)"/>
    <g transform="translate(300 338)">
      <path stroke="url(#foil)" stroke-width="1.5" fill="none" d="M14 0Q48 -12 100 0Q48 -5 14 0M-14 0Q-48 -12 -100 0Q-48 -5 -14 0"/>
      ${sparkle(0,0,14)+sparkle(27,6,4)+sparkle(-27,6,4)}
    </g>
    <path d="M2 4L247 188 273 168Q300 148 327 168L353 188 598 4V379H2Z" filter="url(#grain)" opacity=".18" style="mix-blend-mode:soft-light"/>
    <g class="flap">
      <path d="M1 9Q1 1 9 1H591Q599 1 599 9L323 238Q300 256 277 238Z" fill="url(#paper)" stroke="#ff6852" stroke-width="2"/>
      <path d="M12 11H588L318 228Q300 241 282 228Z" fill="none" stroke="url(#foil)" stroke-width="3"/>
      <path d="M32 18H568L300 230Z" fill="none" stroke="url(#foil)" stroke-width="1.5"/>
      <path d="M1 9H599L300 252Z" filter="url(#grain)" opacity=".21" style="mix-blend-mode:soft-light"/>
      ${sparkle(300,90,17)+sparkle(266,104,6)+sparkle(334,104,6)+sparkle(319,63,5)+sparkle(281,63,5)}
    </g>
    <g class="seal"><g transform="translate(300 216)">
      <path d="M-63-8Q-59-19-57-32T-31-54Q-13-71 4-64Q23-63 37-53T57-29Q72-16 62 8Q65 32 46 43Q37 62 19 60Q2 73-13 65Q-36 66-42 50Q-64 43-60 26Q-70 10-63-8Z" fill="url(#wax)" stroke="#a31411" stroke-width="3"/>
      <circle r="54" fill="url(#wax)" stroke="#780716" stroke-width="3"/>
      <circle r="50" stroke="url(#foil)" stroke-width="3" fill="none"/>
      <circle r="44" stroke="#ffc27b" stroke-width="2" stroke-dasharray="1 6" stroke-linecap="round" fill="none"/>
      <path d="${heart}" fill="url(#foil)" stroke="#780716" stroke-width="2" transform="scale(1.18)"/>
      <path d="M-56-21Q-51-43-26-54M-45-19Q-31-47-4-48" stroke="#ffc6a6" stroke-width="3" fill="none" stroke-linecap="round"/>
    </g></g>
  </svg>`;
}

function giftBox(){
  return `<svg class="gift-box" viewBox="0 0 600 420" aria-hidden="true">
    <defs>
      <linearGradient id="box-red" x2=".8" y2="1">
        <stop stop-color="#ff5b5f"/><stop offset=".45" stop-color="#cf1028"/><stop offset="1" stop-color="#69091b"/>
      </linearGradient>
      <linearGradient id="box-gold" x2="1" y2=".2">
        <stop stop-color="#fff1ae"/><stop offset=".25" stop-color="#d69a3b"/><stop offset=".52" stop-color="#fff5c6"/><stop offset="1" stop-color="#ad681f"/>
      </linearGradient>
      <filter id="box-shadow" x="-30%" y="-30%" width="160%" height="180%">
        <feDropShadow dx="0" dy="18" stdDeviation="16" flood-color="#020319" flood-opacity=".7"/>
      </filter>
    </defs>
    <g filter="url(#box-shadow)">
      <path d="M92 147H508V359Q508 372 495 372H105Q92 372 92 359Z" fill="url(#box-red)" stroke="#ffcf75" stroke-width="5"/>
      <path d="M276 147H324V372H276Z" fill="url(#box-gold)"/>
      <path d="M67 101Q300 54 533 101V168H67Z" fill="url(#box-red)" stroke="#ffcf75" stroke-width="5"/>
      <path d="M276 101H324V168H276Z" fill="url(#box-gold)"/>
      <path d="M300 104Q224 18 166 51Q128 72 300 104Q376 18 434 51Q472 72 300 104Z" fill="url(#box-gold)" stroke="#ffeaa3" stroke-width="3"/>
      <circle cx="300" cy="105" r="25" fill="#f1bd5d" stroke="#fff2aa" stroke-width="4"/>
      <path d="M300 105l-18 31m18-31 18 31" stroke="#fff2aa" stroke-width="5" stroke-linecap="round"/>
    </g>
    ${repeat(12,i=>`<g transform="translate(${70+i*44} ${34+(i%3)*17}) rotate(${i*19})">${sparkle(0,0,4+i%3)}</g>`)}
  </svg>`;
}

function bouquet(){
  // Back to front, each row is tucked into the arc of the one above it.
  const rows=[6,9,11,12,13,13,12,10,8,6];
  const heads=[], stems=[];
  rows.forEach((size,row)=>{
    for(let j=0;j<size;j++){
      const k=heads.length, offset=(j-(size-1)/2)*38+(row===5?10:0);
      const x=300+offset+Math.sin(k*3)*3;
      const y=61+row*31+offset*offset*.00087+6*Math.sin(k*1.75);
      const tilt=offset*.13+7*Math.cos(k*1.8);
      const scale=.96+.08*Math.cos(k*3.1);
      stems.push(`<path d="M${x} ${y} Q${x} ${y+85} ${300+offset*.16} 503"/>`);
      heads.push(`<use class="tulip" href="#black-tulip" transform="translate(${x} ${y}) rotate(${tilt}) scale(${scale})"/>`);
    }
  });
  const leaves=repeat(46,i=>{
    const a=i*2.4, x=300+Math.sin(a)*(219+30*Math.sin(i)), y=220+Math.cos(a)*153;
    return `<use href="#leaf" transform="translate(${x} ${y}) rotate(${Math.sin(a)*57+16*Math.cos(i)}) scale(${.62+i%5*.1})"/>`;
  });
  return `<svg class="bouquet" viewBox="0 0 600 660" role="img" aria-label="100 black tulips tied with a crimson bow">
    <defs>
      <linearGradient id="wrap">
        <stop stop-color="#ffefcf"/><stop offset=".15" stop-color="#d5ad7f"/><stop offset=".27" stop-color="#ffebc6"/>
        <stop offset=".49" stop-color="#fffaec"/><stop offset=".69" stop-color="#ebc999"/><stop offset=".83" stop-color="#fff5db"/><stop offset="1" stop-color="#ca986b"/>
      </linearGradient>
      <linearGradient id="fold" x2=".8" y2=".3">
        <stop stop-color="#b77a49"/><stop offset=".5" stop-color="#fff0ca"/><stop offset="1" stop-color="#d3a469"/>
      </linearGradient>
      <linearGradient id="satin" x2=".3" y2="1">
        <stop stop-color="#66051e"/><stop offset=".27" stop-color="#bc0a2d"/><stop offset=".43" stop-color="#fa4656"/>
        <stop offset=".68" stop-color="#af0627"/><stop offset="1" stop-color="#50011e"/>
      </linearGradient>
      <linearGradient id="blade">
        <stop stop-color="#123632"/><stop offset=".45" stop-color="#629278"/><stop offset=".51" stop-color="#a5ba82"/><stop offset="1" stop-color="#2b533b"/>
      </linearGradient>
      <linearGradient id="silk" x1="0" y1="0" x2=".95" y2=".45">
        <stop stop-color="#665967"/><stop offset=".18" stop-color="#242028"/><stop offset=".43" stop-color="#090810"/>
        <stop offset=".76" stop-color="#010106"/><stop offset="1" stop-color="#2f2737"/>
      </linearGradient>
      <linearGradient id="velvet" x1=".95" y1=".1" x2=".12" y2=".7">
        <stop stop-color="#504958"/><stop offset=".2" stop-color="#24212a"/><stop offset=".72" stop-color="#08070c"/><stop offset="1" stop-color="#15101b"/>
      </linearGradient>
      <g id="leaf"><path d="M0 50Q-36 2 0-64Q-8-21 6 1Q15 25 0 50" fill="url(#blade)"/></g>
      <g id="black-tulip" stroke-linejoin="round">
        <path d="M0 25Q-3 2 5-18Q10 8 0 25" fill="#9fb2a0" transform="rotate(37) translate(0 19)"/>
        <path d="M-16 2Q-15-18-4-27Q2-22 5-17L11-23Q20-13 15 6Z" fill="url(#silk)" stroke="#8c7e8a" stroke-width="1.1"/>
        <path d="M1 23Q-23 21-17-23Q-10-15 1-12Q16-7 11 16Z" fill="url(#silk)" stroke="#807783" stroke-width="1"/>
        <path d="M-6 22C-16-7 13-11 17-22Q25 17 2 23Z" fill="url(#velvet)" stroke="#625b69" stroke-width="1.2"/>
        <path d="M-13-13Q-17 5-9 13M-4 6Q-1-7 12-13" fill="none" stroke="#b0a5b8" stroke-opacity=".53" stroke-width=".9"/>
      </g>
      <g id="bow">
        <path d="M0 0C-77-126-155-83-154-17Q-140 50-16 10Z" fill="url(#satin)" stroke="#6e0b1c" stroke-width="3"/>
        <path d="M-23 6Q-110-41-147-8Q-113 33-23 6" fill="#64041b"/>
        <path d="M-16-4Q-93-93-138-49Q-99-70-16-4" fill="#ff7a78" opacity=".68"/>
        <path d="M-10 4C-67 29-70 103-162 93L-131 68L-142 36Q-90 78-10 4" fill="url(#satin)" stroke="#8a0b26" stroke-width="2"/>
      </g>
    </defs>
    <path d="M285 534L10 207 61 154 60 82 151 84 206 12 304 58 415 7 455 86 539 68 546 165 590 212 319 534Z" fill="url(#wrap)" stroke="#fce6a3" stroke-width="4"/>
    <path d="M295 522L14 216 89 248 67 99 289 245 525 92 494 266 582 216 314 519Z" fill="url(#fold)"/>
    <clipPath id="inside-wrap"><path d="M0 0H600V208L325 478H275L0 208Z"/></clipPath>
    <g stroke="#457359" stroke-width="6" fill="none" clip-path="url(#inside-wrap)">${stems.join('')}</g>
    ${leaves}
    ${heads.join('')}
    <path d="M256 489L207 623 256 612 299 646 333 621 390 639 341 490Z" fill="url(#wrap)" stroke="#efd393" stroke-width="4"/>
    <path d="M263 497L230 620 270 598 288 506M322 505L343 606 380 627Z" fill="url(#fold)"/>
    <path d="M9 224Q142 375 394 407L339 514 254 511Z" fill="url(#wrap)" stroke="#fff2c9" stroke-width="4"/>
    <path d="M27 257L255 508 284 502Z" fill="url(#fold)"/>
    <path d="M589 229Q465 351 192 420L265 515 337 516Z" fill="url(#wrap)" stroke="#fff4d6" stroke-width="4"/>
    <path d="M570 257L332 519 305 507Z" fill="url(#fold)"/>
    <path d="M211 430Q464 357 549 279" fill="none" stroke="#bc873d" stroke-width="3"/>
    <g transform="translate(300 491)">
      <use href="#bow"/><use href="#bow" transform="scale(-1 1)"/>
      <rect x="-32" y="-31" width="64" height="62" rx="18" fill="url(#satin)" stroke="#79041d" stroke-width="3"/>
      <path d="${heart}" fill="#ffde94" stroke="#a55a22" stroke-width="2" transform="scale(.73)"/>
    </g>
  </svg>`;
}
// A paper-cut scene stands in for each photo until the sender chooses their own.
const captions = ['Our late-night talks', 'Laughing over nothing', 'The quiet moments', 'Your hand in mine', 'One more goodnight', 'Another year of us'];
function scene(i) {
  const [top,bottom,hill] = [
    ['#262457','#ab88c7','#534675'],['#499dcc','#ffe3ca','#86b681'],
    ['#c55f71','#ffdd9a','#884863'],['#768bcb','#ffd1c9','#696096'],
    ['#122257','#568bbd','#223e72'],['#271439','#9a516b','#422549']
  ][i%6];
  const night = i===4;
  const face = night
    ? '<path d="M-18 4q7 8 14 0m22 0q7 8 14 0" stroke="#512f31" stroke-width="3" stroke-linecap="round" fill="none"/>'
    : '<ellipse cx="-11" cy="5" rx="3" ry="4"/><ellipse cx="25" cy="5" rx="3" ry="4"/>';
  const bear = (x,y,color,flip)=> `<g transform="translate(${x} ${y}) scale(${flip} 1)" stroke="#512f31" stroke-width="2.4">
    <g fill="${color}">
      <ellipse cy="62" rx="38" ry="46"/>
      <circle cx="-31" cy="-22" r="14"/><circle cx="30" cy="-22" r="14"/>
      <rect x="-44" y="-29" width="88" height="72" rx="35"/>
      <ellipse cx="-28" cy="91" rx="16" ry="14"/><ellipse cx="27" cy="91" rx="16" ry="14"/>
      <ellipse cx="-25" cy="57" rx="12" ry="18" transform="rotate(-29 -25 57)"/>
      <ellipse cx="30" cy="58" rx="12" ry="18" transform="rotate(48 30 58)"/>
    </g>
    <g fill="#432a24" stroke="none">${face}
    <ellipse cx="8" cy="11" rx="4" ry="3"/><g fill="#ff9788"><ellipse cx="-21" cy="16" rx="8" ry="4"/><ellipse cx="34" cy="16" rx="7" ry="4"/></g></g>
    <path d="${i===1?'M-2 14Q8 39 18 14Z':'M1 15Q4 22 8 15Q12 22 15 15'}" fill="${i===1?'#fc8475':'none'}" stroke-linecap="round"/>
    ${i===1?`<g fill="#48284c" stroke="#f96173" stroke-width="4">
      <path d="${heart}" transform="translate(-10 5) scale(.58)"/><path d="${heart}" transform="translate(25 5) scale(.58)"/><path d="M4 3H12"/></g>
      <path d="M-17 4l4-5M19 4l4-5" stroke="white" stroke-linecap="round"/>`:''}
    ${i===5?`<path d="M-29 -24L-14 -80 16 -30Z" fill="${flip===1?'#ed5364':'#719dc6'}"/>
    <path d="M-20 -59l16 2m-21 14 31 3" stroke="#fff3a9" stroke-width="5"/>
    <circle cx="-14" cy="-80" r="6" fill="#ffe497"/>`:''}
    </g>`;
  const leftBear=bear(107,150,'#bc8156',1), rightBear=bear(195,159,'#fff4dc',-1);
  const foreground=[
    `<g transform="translate(0 14)">${leftBear+rightBear}
      <g stroke="#392b3a" stroke-width="3" fill="#665786">
      <rect x="46" y="138" width="23" height="42" rx="6"/><rect x="231" y="147" width="23" height="42" rx="6"/></g></g>
      <g fill="#fff8ed"><path d="M97 97V63q0-12 14-12h64q14 0 14 12v15q0 12-14 12h-68l-10 12Z"/>
      <rect x="190" y="26" width="64" height="30" rx="14"/></g>
      <path d="${heart}" transform="translate(222 41) scale(.38)" fill="#fa5376"/>
      ${repeat(3,j=>`<circle cx="${124+19*j}" cy="71" r="4" fill="#916c92"/>`)}`,
    `<g transform="translate(-40 -49) scale(1.25)">${leftBear+rightBear}</g>`,
    `<path d="M0 146H300V300H0Z" fill="#ffaa86"/>
      ${repeat(27,j=>`<path d="M${j*73%290} ${150+j*29%130}h${16+j%10}" stroke="#ffe7af" stroke-width="3" stroke-linecap="round"/>`)}
      <path d="M0 271Q137 233 300 256V300H0Z" fill="#6f4360"/>
      <g transform="translate(47 89) scale(.69)">${leftBear+rightBear}</g>
      <path d="M119 65q7-6 14 1 8-13 18-10m15-13q7-5 12 1 8-12 17-8" stroke="#482744" fill="none" stroke-width="3"/>`,
    `${leftBear+rightBear}<path d="${heart}" transform="translate(152 78) scale(.65)" fill="#ff596a" stroke="#ffb197" stroke-width="3"/>
      ${repeat(12,j=>`<g transform="translate(${j*73%295} ${258+j*41%45})"><circle r="9" fill="#ffbcc5"/><circle r="4" fill="#ffdc5d"/></g>`)}`,
    `${leftBear+rightBear}
      <path d="M0 199Q54 184 149 203T300 197V300H0Z" fill="#7175a8" stroke="#b7cbff" stroke-width="10"/>
      ${repeat(15,j=>sparkle((j*73+14)%300,222+j*37%72,6))}
      <text x="136" y="98" fill="#fffad7" transform="rotate(-18 135 96)" font-size="27">z<tspan dy="-12" font-size="32">z</tspan><tspan dy="-14" font-size="39">Z</tspan></text>`,
    `${repeat(3,k=>`<g transform="translate(${43+k*115} ${55+k%2*16})">
      ${repeat(18,j=>`<path transform="rotate(${20*j})" d="M0 8v${15+j%4*5}" stroke="${['#ff9b95','#ffdb7d','#c8afff'][k]}" stroke-width="2.6" stroke-linecap="round"/>`)}
    </g>`)}${leftBear+rightBear}
    ${repeat(23,j=>`<rect x="${j*179%300}" y="${j*41%300}" width="4" height="8" fill="${j%2?'#ffdf8b':'#ff8276'}"/>`)}`
  ][i];
  return `<svg viewBox="0 0 300 300" aria-hidden="true"><defs>
    <linearGradient id="dusk${i}" x2="0" y2="1"><stop stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient></defs>
    <rect width="300" height="300" fill="url(#dusk${i})"/>
    ${i===5?'':`<circle cx="${i===2?80:i%2?219:55}" cy="${i===2?120:65}" r="${i===2?54:28}" fill="#fff2bb"/>`}
    ${repeat(26,j=>sparkle((j*137+15)%300, (j*47+9)%165, 1+j%5))}
    <path d="M0 188Q65 140 150 190T300 176V300H0Z" fill="${hill}"/>
    <path d="M0 218Q100 231 300 194V300H0Z" fill="#131732" opacity=".43"/>
    ${repeat(36,j=>`<circle cx="${j*167%300}" cy="${198+j*69%98}" r="${j%3+1}" fill="#ffdfa5"/>`)}
    ${foreground}
  </svg>`;
}
const albumNames=[
  'First meet together with Xhande and Vj',
  'Second hangout and first meet with the Fam',
  'Our latenight outs/foodtrip',
  'First gala with te Hon, te Yen, ya Bryan, and Claide',
  'First work opportunity ft. Me and Papa',
  'First day as Pocari Diser',
  'First date (?)',
  'Random moments'
];
function albumItems(index){
  const items=data.photos.filter(pic=>pic.album===index);
  if(data.video?.album===index) items.push(data.video);
  return items;
}
function polaroid(item,index,caption,large=false){
  let art=scene(index%captions.length);
  if(item && item===data.video){
    art=large?'<video playsinline controls preload="metadata" aria-label="Our video"></video>':
      `<span class="video-thumb">${icon('play')}</span>`;
  }else if(item?.src){
    const focus=!large&&['left','right'].includes(item.focus)?item.focus:'center';
    art=`<img src="${escapeText(item.src)}" style="object-position:${focus}" alt="${escapeText(caption)}" loading="${large?'eager':'lazy'}">`;
  }
  return `<span class="paper-photo">${art}<span class="caption">${escapeText(caption)}</span></span>`;
}
function photo(i){return polaroid(data.photos[i],i,captions[i]);}
function record() {
  return `<div class="vinyl" aria-hidden="true"><span>♥</span></div>`;
}

function decorations(){
  const bulbs = repeat(42,i=>{
    const x=i*35-10;
    const y=8+Math.abs(Math.sin(x*Math.PI/480))*36;
    const tint=['#ffdaa0','#fff2bc','#ff967e','#ffe5a4','#ffc368','#caacff'][i%6];
    return `<g style="color:${tint}" transform="translate(${x} ${y})"><path stroke="#c7a262" stroke-width="2.2" d="M0 0v7"/>
      <ellipse class="bulb" cy="11" rx="3.4" ry="6" fill="currentColor" style="animation-delay:-${i%5*.8}s"/></g>`;
  });
  const balloon=`<svg viewBox="-38 -31 76 176" aria-hidden="true">
    <path d="M0 22C-17 52 20 56 1 81S22 113 0 140" fill="none" stroke="#f6bd74" stroke-width=".65"/>
    <path d="M0 20L-3 28L3 28Z" fill="#ef2f42"/>
    <path d="${heart}" fill="url(#helium)" stroke="#ff7870" stroke-width=".4"/>
    <path d="M-21-9Q-19-19-10-17M6-15Q13-22 20-15" stroke="#ffd9ce" stroke-linecap="round" stroke-width="2" opacity=".85" fill="none"/>
    <path d="M-23 0Q-19 9-3 20M23-6Q23 4 10 11" stroke="#ff655f" fill="none" stroke-width="1.2"/>
    <ellipse cx="-17" cy="-9" rx="4" ry="6" fill="white" opacity=".25" transform="rotate(25 -17 -9)"/>
  </svg>`;
  select('#party').innerHTML=`<svg class="lights" viewBox="0 0 1440 78" preserveAspectRatio="none">
    <defs><radialGradient id="helium" cx=".35" cy=".24" r=".75">
    <stop stop-color="#ff887d"/><stop offset=".21" stop-color="#fa3540"/><stop offset=".56" stop-color="#ce031f"/><stop offset=".87" stop-color="#810320"/><stop offset="1" stop-color="#ff3838"/></radialGradient></defs>
    <path d="M0 8q240 72 480 0q240 72 480 0q240 72 480 0" fill="none" stroke="#998057" stroke-width="1.5"/>
    ${bulbs}</svg>${repeat(4,i=>`<div class="balloon b${i}">${balloon}</div>`)}`;
}
function nightSky(){
  const sky=select('#sky'), ctx=sky.getContext('2d');
  let w,h,dpr,base,bursts=[],stars=[],frame,last=0,next=0;
  const colors=['#ffbd69','#ff767e','#ffe19d','#b491ff','#ffb04a','#7dcfff'];
  function burst(x,y,radius,color,age=0) {
    const points=Array.from({length:105},(_,i)=>{
      const a=i*2.4, v=radius*(.42+.6*Math.random());
      return {x:v*Math.cos(a),y:v*Math.sin(a),life:.67+Math.random()*.42};
    });
    bursts.push({x,y,points,color,age});
  }
  function resize(){
    w=innerWidth; h=innerHeight; dpr=Math.min(devicePixelRatio,2);
    sky.width=w*dpr; sky.height=h*dpr;
    ctx.setTransform(dpr,0,0,dpr,0,0);
    base=Math.min(w*.22,h*.21);
    stars=Array.from({length:Math.min(550,w*h/2400+90)},(_,i)=>({
      x:Math.random()*w,y:Math.random()*h,v:Math.random()*5,size:.4+Math.random()*1.1, confetti:i%6===0
    }));
    bursts=[];
    burst(.16*w,.33*h,base,colors[0],.48);
    burst(.85*w,.26*h,base*.83,colors[1],.39);
    burst(.77*w,.7*h,base*.6,colors[2],.57);
    if(motion.matches) draw(0);
  }
  function draw(now){
    const dt=motion.matches?0:Math.min((now-last)/1650,.035);
    if(!motion.matches){
      frame=requestAnimationFrame(draw);
      if(now-last<31) return;
    }
    last=now;
    ctx.clearRect(0,0,w,h);
    stars.forEach(({x,y,size,v,confetti},i)=>{
      ctx.globalAlpha=.56+.38*Math.sin(now*.0016+v*3);
      ctx.fillStyle=confetti?colors[Math.floor(v*4)%6]:'#ffedc7';
      if(confetti){
        const a=v*11+now*.0015;
        ctx.save();
        ctx.translate(x+Math.sin(a)*15,(y+now*(.008+v*.004))%(h+20)-10);
        ctx.rotate(a);
        ctx.fillRect(-1,-4,2.8,7*Math.cos(a));
        ctx.restore();
      }else if(i%15===0){
        ctx.save();
        ctx.translate(x,y);
        ctx.scale(size*.6,size*.6);
        ctx.fill(new Path2D(star));
        ctx.restore();
      }else ctx.fillRect(x,y,size,size);
    });
    if(now>next&&dt){
      next=now+490+Math.random()*370;
      const x=.06+.24*Math.random();
      burst(w*(Math.random()>.5?x:1-x),h*(.12+Math.random()*.65),base*(.56+Math.random()*.52),colors[Math.floor(Math.random()*6)]);
    }
    ctx.globalCompositeOperation='lighter';
    for(const fire of bursts) {
      const t=fire.age+=dt, spread=1-Math.exp(-3.6*t);
      const glow=ctx.createRadialGradient(fire.x,fire.y,0,fire.x,fire.y,base);
      glow.addColorStop(0,fire.color);glow.addColorStop(1,'transparent');
      ctx.fillStyle=glow;ctx.globalAlpha=.19*(1-Math.min(t,1));
      ctx.fillRect(fire.x-base,fire.y-base,base*2,base*2);
      fire.points.forEach(({x,y,life},i)=>{
        if(t>=life) return;
        const alpha=Math.min(1,(life-t)*1.8)*(.77+.22*Math.sin(i+now*.012));
        ctx.fillStyle=i%4?fire.color:'#ffebbf';
        for(let j=0;j<10;j++){
          const f=spread*(1-j*.032);
          const s=j===0?1.9:1.15;
          ctx.globalAlpha=alpha*(1-j/10);
          ctx.fillRect(fire.x+x*f,fire.y+y*f+base*.34*t*t*f*f,s,s);
        }
      });
    }
    ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;
    bursts=bursts.filter(b=>b.age<1.1);
  }
  function start(){
    cancelAnimationFrame(frame);resize();
    last=performance.now();next=last+420;
    if(!motion.matches) frame=requestAnimationFrame(draw);
  }
  window.addEventListener('resize',resize);
  motion.addEventListener('change',start);
  start();
  return (count=2)=>{if(!motion.matches) Array.from({length:count},(_,i)=>{
    burst(w*(.08+Math.random()*.84),h*(.12+Math.random()*.58),base*(.72+Math.random()*.62),colors[i%colors.length]);
  });};
}
const cheers=nightSky();
decorations();
let page='',timer,slide=0,auto=false,notification;
let albumIndex=0,sequence=[],allAlbums=false;
const count=()=>sequence.length;
const year=()=>`<div class="year">${escapeText(data.year)}</div>`;
const greeting=()=>`<h1>Happy New Year, <span>${nameText()}!</span></h1>`;
const back=(target='home',text='Back')=>`<button class="back" data-action="${target}">${icon(target==='cover'?'repeat':'back')}${text}</button>`;
let fireworksContext;
function fireworksAudio(index=0){
  const AudioEngine=window.AudioContext||window.webkitAudioContext;
  if(!AudioEngine) return;
  try{
    fireworksContext ||= new AudioEngine();
    if(fireworksContext.state==='suspended') fireworksContext.resume();
    const now=fireworksContext.currentTime;
    const i=index%4;
    {
      const start=now;
      const duration=.55+i*.12;
      const buffer=fireworksContext.createBuffer(1,fireworksContext.sampleRate*duration,fireworksContext.sampleRate);
      const data=buffer.getChannelData(0);
      for(let j=0;j<data.length;j++){
        const t=j/data.length;
        data[j]=(Math.random()*2-1)*Math.pow(1-t,2);
      }
      const source=fireworksContext.createBufferSource();
      const filter=fireworksContext.createBiquadFilter();
      const gain=fireworksContext.createGain();
      filter.type='lowpass';filter.frequency.value=520+i*90;
      gain.gain.setValueAtTime(.0001,start);
      gain.gain.exponentialRampToValueAtTime(.22/(i+1),start+.012);
      gain.gain.exponentialRampToValueAtTime(.0001,start+duration);
      source.buffer=buffer;source.connect(filter).connect(gain).connect(fireworksContext.destination);
      source.start(start);
      const boom=fireworksContext.createOscillator();
      const boomGain=fireworksContext.createGain();
      boom.type='sine';
      boom.frequency.setValueAtTime(72-i*7,start);
      boom.frequency.exponentialRampToValueAtTime(28,start+.38);
      boomGain.gain.setValueAtTime(.0001,start);
      boomGain.gain.exponentialRampToValueAtTime(.14/(i+1),start+.018);
      boomGain.gain.exponentialRampToValueAtTime(.0001,start+.42);
      boom.connect(boomGain).connect(fireworksContext.destination);
      boom.start(start);boom.stop(start+.43);
    }
  }catch{ /* Audio is optional; the visual fireworks still play. */ }
}
function cover(letter=false){
  return `<section class="cover">
    ${year()+greeting()}
    <button class="gift" data-action="open" aria-label="Open your New Year surprises">
      <span class="float">${giftBox()}
        ${repeat(6,i=>`<i class="glint s${i}">✦</i>`)}
      </span>
      <span class="tap">${icon('tap')} Tap here po</span>
    </button>
  </section>`;
}
function home(){
  const objects=[envelope(),photo(0),bouquet()];
  return `<section class="home">
    <p class="smallcaps">Welcoming ${escapeText(data.year)} with you</p>
    ${greeting()}
    <div class="bigyear">${escapeText(data.year)}</div>
    <div class="choices">
    ${['A Letter for You','Memories','Flowers for every thought'].map((label,i)=>`
      <button data-action="${['letter','memories','flowers'][i]}">
      <span class="object">${objects[i]}</span>${label}</button>`).join('')}
    </div>
    <p class="hint">Open each surprise <span>♡</span></p>
    ${back('cover','Start over')}
  </section>`;
}
function read(){
  return `<section class="read letter">
    <h1>A letter for you</h1>
    <article class="parchment"><div class="ink">♥</div><div class="words">${escapeText(data.letter)}</div></article>
    ${back()}</section>`;
}
function gallery(){
  return `<section class="collection"><h1>Our memories</h1>
    <div class="album books">${albumNames.map((title,index)=>{
      const items=albumItems(index);
      return `<button data-book="${index}" aria-label="Open ${escapeText(title)}">
        ${polaroid(items[0],index,title)}
        <span class="book-count">Album ${String(index+1).padStart(2,'0')}${items.length?' · '+items.length:''}</span>
      </button>`;
    }).join('')}</div>
    <div class="actions">${back()}<button class="back" data-action="all">${icon('play')}Play all</button></div>
  </section>`;
}
function album(){
  const title=albumNames[albumIndex];
  const items=albumItems(albumIndex);
  return `<section><h1 class="album-title">${escapeText(title)}</h1>
    ${items.length?`<div class="album">${items.map((item,i)=>`<button data-photo="${i}">${polaroid(item,albumIndex,item.caption||(item===data.video?'Our video':`Memory ${i+1}`))}</button>`).join('')}</div>`:
      `<div class="placeholder">${polaroid(null,albumIndex,'More memories coming soon ♡')}</div>`}
    <div class="actions">${back('gallery','Albums')}${items.length?`<button class="back" data-action="start">${icon('play')}Slideshow</button>`:''}</div>
  </section>`;
}
function startShow(all,index=0,automatic=true){
  allAlbums=all;
  sequence=all?albumNames.flatMap((_,i)=>albumItems(i)):albumItems(albumIndex);
  // Keep the illustrated preview available while the first album is still empty.
  if(!sequence.length) sequence=albumNames.map((title,album)=>({album,caption:title}));
  slide=index;
  auto=automatic&&!motion.matches;
  render('slideshow');
}
function advanceSlide(){
  if(slide+1===count()) render(allAlbums?'gallery':'album');
  else {slide++;showSlide();}
}
function updateSlideshow(){
  clearTimeout(timer);
  const toggle=select('[data-action="auto"]');
  toggle.innerHTML=icon(auto?'pause':'play');
  toggle.setAttribute('aria-label',auto?'Pause slideshow':'Play slideshow');
  if(auto&&!select('.slide video')) timer=setTimeout(advanceSlide,3400);
}
function releaseVideo(){
  const video=select('.slide video');
  if(!video) return;
  video.onplaying=video.onpause=video.onended=video.onerror=null;
  video.pause();
  video.removeAttribute('src');
  video.load();
  fadeMusic(false);
}
function showSlide(){
  releaseVideo();
  const item=sequence[slide];
  albumIndex=item.album;
  const isVideo=item===data.video;
  select('.show-title').textContent=albumNames[albumIndex];
  select('.slide').innerHTML=polaroid(item,albumIndex,item.caption||(isVideo?'Our video':`Memory ${slide+1}`),true);
  select('.position').textContent=`${slide+1} / ${count()}`;
  const video=select('.slide video');
  if(video){
    video.onplaying=()=>fadeMusic(true);
    video.onpause=()=>fadeMusic(false);
    video.onended=()=>{
      fadeMusic(false);
      if(auto) advanceSlide();
    };
    video.onerror=()=>{fadeMusic(false);notify('This browser couldn’t play the video. Try opening the greeting in Edge or Chrome.');};
    video.src=item.src;
    if(auto) video.play().catch(()=>{if(video.isConnected)notify('Tap the video to play it.');});
  }
  updateSlideshow();
}
function slideshow(){
  return `<section class="show"><h2 class="show-title"></h2><div class="slide"></div>
  <div class="actions">
    <button class="round" data-action="prev" aria-label="Previous memory">${icon('back')}</button>
    <button class="round" data-action="auto" aria-label="Pause slideshow"></button>
    <button class="round" data-action="next" aria-label="Next memory">${icon('next')}</button>
  </div><span class="position" aria-live="polite"></span>
  <div class="actions">${back('gallery','Albums')}<button class="back" data-action="album">${icon('grid')}This album</button></div></section>`;
}
const reasons=data.reasons || [
  "You’re the first person I want to tell when something good happens, even if it’s tiny.",
  "Bahalag unsa ka taas sakong adlaw, usa ka hi gikan nimo makes me smile",
  "You look cute pag mo ingun ko na nakakita nako ana na reels/video tas when you look away dala snob",
  "You ask me if natug ba ko",
  "It feels nice to talk to you, always worth it",
  "You let me say the things that are on my mind",
  "I like it when we just send each other reels or videos if we have nothing else to talk about, even if it is just random",
  "Na notice nako na di na kaayu ko nimo byaan if naay lalis, Thank you",
  "you never actually left, you'll just sit outside, or lakaw pero mo balik dayun",
  "You remember na mo update every now and then",

  "Your smile gets to me in a way na ma wala akong problems or mga gipang huna-huna",
  "You have a laugh that makes me laugh and makes me 100x happier",
  "I love it when your telling stories and makita nako sa imong ma ta ug unsa ka ka happy sa pag share",
  "Apaka cute when you're around friends",
  "You look extra handsome when you’re concentrating and have no idea I’m looking.",
  "I love you because you're not pretentious  when you're around friends, bahalag naa ko",
  "I love how your hair falls over your eyes. Ganahan ko mohipos ana for you.",
  "I love the face you make when you know you’ve said something silly.",
  "You look cute pag mo ingon ka nako na gi gutom na ba ko, bisag ikaw ang gi gusla na gyud",
  "I can be in the middle of something completely ordinary and smile just thinking about you.",

  "I love that I can tell you I miss you five minutes after saying it the first time.",
  "Ganahan ko whenever naa kay i rant nako, about random things, if gi sapot ka or naay something na nahitabo",
  "You know that sometimes all I need is for you to stay and listen.",
  "I can tell you the messy version of a story before I’ve figured out how I feel about it.",
  "You make it easy to ask for a little lambing.",
  "I love your sense of humor, it is very new to me",
  "I love your ability to find hapiness sa mga simple ra kaayu na butang",
  "Even when we’re both quiet, I feel at peace with you.",
  "You make it easier for me to ask for a hug when I need one.",
  "With you, I can cry and still feel okay afterwards",

  "I love your personality, yung tipong karun pa ko naka sugat ug \"ikaw\"",
  "I love the way you become playful when you're comfortable.",
  "Kita ra gyud duha ang makasabot sa uban natong jokes.",
  "I love that half our selfies are just us trying to fit our faces into the frame.",
  "You’re my favorite person to tease, especially when you tease me back.",
  "You always know how to make me smile when I’m hungry or in a bad mood.",
  "Ganahan ko anang magpugong kag katawa unya makita ra gihapon sa imong mata.",
  "I love how seeing your name on my notifications makes me happy.",
  "I love how time seems to pass differently when I'm with you.",
  "I love how we can go from talking about something to debating what to eat in ten seconds.",

  "I love being someone you can talk to.",
  "I know you care",
  "I love it when you tell me you got home safely. I get to breathe a little easier.",
  "You notice when my replies get quieter than usual.",
  "I love hearing “kaon ta” from you. Apil ko pirmi sa imong plano.",
  "You give me time to find the right words, even when I start over three times.",
  "I love that you share the random details of your day. I want to know those, too.",
  "I love how gentle you are with the cat when it falls asleep on you.",
  "I love the anticipation of spending time with you.",
  "You turn ordinary days into memories I want to keep.",

  "I admire how hard you work for the things you want.",
  "I see you trying again on days when it would be so easy to give up.",
  "You know your priorities",
  "I love your silly jokes",
  "You can admit when you don’t know something. I think that takes confidence.",
  "I love the way you treat people, bahalag maldita ka nako usahay",
  "I love watching you figure out how to fix things with your own two hands.",
  "I admire that you have dreams of your own. I’m so excited to cheer for you.",
  "You’re willing to laugh at yourself when something goes a little wrong.",
  "I love that you’re still becoming someone you can be proud of.",

  "Even when we disagree, I still feel loved and understood.",
  "We can say “wait, lahi akong pasabot” and give each other another chance to explain.",
  "You help me see the part of the story I missed when I was busy being upset.",
  "I love that you can say sorry and mean it.",
  "You give me a chance to make things right when I mess up.",
  "You’re honest with me, even when the conversation is awkward.",
  "Ganahan ko nga kabalo ta mopahuway sa lalis ug balikan ang problema kung kalma na ta.",
  "I love that first little smile we share after we make up.",
  "You trust me enough to tell me when something hurts.",
  "I love that we keep learning how to love each other better.",

  "You make me want to be as patient with myself as you are with me.",
  "Your faith in me is contagious. Little by little, I’m learning to believe in myself, too.",
  "Because of you, I’m learning to say “mingaw ko nimo” instead of acting like I’m fine.",
  "You remind me to rest after everything",
  "I like who I am when I’m with you.",
  "You make me want to learn the little things you love so I can surprise you with them.",
  "Because of you, it’s easier for me to say when I need help.",
  "I love your ability to keep going despite life's difficulties.",
  "You make me want to take better care of myself so we get more years together.",
  "I love the memories that unexpectedly remind me of you.",

  "I love that a bench and a box of burgers can be a perfect date with you.",
  "When you hug me, it feels like the whole world could stop for a moment.",
  "I still smile at that picture of us in the tricycle mirror.",
  "I want to save you the best bite, even when I’m really hungry.",
  "Ganahan ko magtan-aw sa atong picture nga parehas tag gisul-ob nga blue.",
  "A laptop/phone, a plate of snacks, and you beside me. That’s my kind of movie night.",
  "You’re my favorite person to do absolutely nothing with.",
  "I love missing you halfway through saying goodbye.",
  "You make me want to take pictures of moments I used to let pass.",
  "I love that there are still so many little things I get to discover about you.",

  "I want to see which of our inside jokes will still make us laugh ten years from now.",
  "I’m excited to get to know every new version of you.",
  "You make me look forward to little things",
  "I love imagining all the places we’ll see and the stories we’ll bring home.",
  "I want to be there for the day you finally get something you’ve worked so hard for.",
  "You’re the one I want to tell about the dreams I’m not ready to share with anyone else.",
  "I love that the thought of growing older with you makes me smile.",
  "You make a new year feel like a whole collection of dates we haven’t had yet.",
  "I get to fall for you all over again, often when you’re just being yourself.",
  "Yo, sa 100 reasons, Mao niakong favorite... Puwede nako ma ipakita nimo ug unsa ko. Pero ni stay gihapun ka. So, thank you ♡"
];

// Keep reading progress in this browser only. The exported HTML starts clean.
const progressCache=new Map();
function openedNotes(){
  const key=`tulips-v1:${location.pathname}:${data.year}:${data.name}`;
  if(!progressCache.has(key)){
    progressCache.set(key,new Set());
  }
  return {key,ids:progressCache.get(key)};
}
const reasonLabel=(i,seen)=>`Reason ${i+1}, ${seen?'read':'unread'}`;
const progressText=n=>n===reasons.length?'All 100 opened. Mahal na mahal kita, Yo!':`${n} of ${reasons.length} opened`;
function flowers(){
  const {ids}=openedNotes();
  return `<section class="flowers">
    <h1>If love needed reasons, all 100 of these would never be enough</h1>
    <p class="invitation">One tulip, One thought, tap a note to read it</p>
    <div class="garden">
      ${bouquet()}
      ${reasons.map((_,i)=>`<button class="reason${ids.has(i)?' seen':''}" data-reason="${i}" aria-haspopup="dialog"
        aria-label="${reasonLabel(i,ids.has(i))}" style="--tilt:${Math.sin(i*2.4)*4}deg">
        <span>${i+1}</span></button>`).join('')}
    </div>
    <p class="tally" role="status">${progressText(ids.size)}</p>
    ${back()}
    <dialog id="reader" aria-labelledby="reason-number" aria-describedby="reason-text">
      <button class="dismiss" data-action="dismiss" aria-label="Close note" autofocus>×</button>
      <article aria-live="polite">
        <div class="ink" aria-hidden="true">♥</div>
        <h2 id="reason-number"></h2>
        <p id="reason-text"></p>
      </article>
      <div class="turn-page">
        <button data-action="earlier">${icon('back')}Previous</button>
        <button data-action="later">Next${icon('next')}</button>
      </div>
    </dialog>
  </section>`;
}
function openReason(i){
  if(i<0||i>=reasons.length) return;
  const dialog=select('#reader');
  const note=select(`[data-reason="${i}"]`);
  dialog.dataset.index=i;
  select('#reason-number').textContent=`Reason ${i+1} of ${reasons.length}`;
  select('#reason-text').textContent=reasons[i];
  select('[data-action="earlier"]').disabled=i===0;
  select('[data-action="later"]').disabled=i===reasons.length-1;
  if(!dialog.open){
    const start=note.getBoundingClientRect();
    dialog.showModal();
    if(!motion.matches&&dialog.animate){
      const end=dialog.getBoundingClientRect();
      const dx=start.left+start.width/2-end.left-end.width/2;
      const dy=start.top+start.height/2-end.top-end.height/2;
      dialog.animate([{transform:`translate(${dx}px,${dy}px) scale(.1)`,opacity:.35},
        {transform:'none',opacity:1}],{duration:320,easing:'cubic-bezier(.2,.8,.25,1)'});
    }
  }
  const {key,ids}=openedNotes();
  if(ids.has(i)) return;
  ids.add(i);
  note.classList.add('seen');
  note.setAttribute('aria-label',reasonLabel(i,true));
  select('.tally').textContent=progressText(ids.size);
  if(ids.size===reasons.length) cheers();
}
function song(){
  return `<section class="song"><h1>Our song for the new year</h1>
    <div class="player">
      <div class="artwork">${data.photos.length?photo(0):scene(5)}${record()}</div>
      <h2>${escapeText(data.title)}</h2>
      <p>${escapeText(data.dedication)}</p>
      <input id="seek" aria-label="Song position" type="range" value="0" min="0" max="1000">
      <div class="times"><span id="elapsed">0:00</span><span id="duration">0:00</span></div>
      <button class="round" data-action="play" aria-label="Play music"></button>
    </div>${back()}</section>`;
}
function notify(text){
  clearTimeout(notification);select('#notice').textContent=text;
  notification=setTimeout(()=>select('#notice').textContent='',4400);
}
const backgroundLevel=.32, videoLevel=.055;
let volumeFrame, mixContext, mixGain;
let musicFadeFrame;
function fadeMusicVolume(target,duration=700){
  cancelAnimationFrame(musicFadeFrame);
  const from=music.volume, start=performance.now();
  function step(now){
    const t=Math.max(0,Math.min(1,(now-start)/duration));
    const eased=t*t*(3-2*t);
    music.volume=from+(target-from)*eased;
    if(t<1) musicFadeFrame=requestAnimationFrame(step);
  }
  musicFadeFrame=requestAnimationFrame(step);
}
function playMusic(){
  fadeMusicVolume(backgroundLevel,900);
  music.play().catch(()=>notify('The background track couldn’t play.'));
}
function fadeMusic(quiet){
  const target=quiet?videoLevel:backgroundLevel;
  if(mixGain){
    mixGain.gain.setTargetAtTime(target,mixContext.currentTime,quiet ? .06 : .18);
    return;
  }
  fadeMusicVolume(target,quiet?700:900);
}
function changeTrack(){
  cancelAnimationFrame(volumeFrame);
  music.loop=true;
  music.volume=0;
  music.src=data.track;
  if(data.track.startsWith('assets/')){
    fetch(data.track).then(r=>{
      if(!r.ok) throw Error('Track request failed');
      return r.blob();
    }).then(blob=>{
      const url=URL.createObjectURL(blob);
      music.src=url;
      music.load();
    }).catch(()=>notify('The background track couldn’t load.'));
  }
  music.addEventListener('loadedmetadata',()=>{
    const chorusStart=95;
    music.currentTime=Math.min(chorusStart,music.duration);
  },{once:true});
}
function play(){
  // Some mobile browsers keep media element volume fixed. Mix through Web Audio there.
  const AudioEngine=window.AudioContext||window.webkitAudioContext;
  if(!mixContext&&music.volume===1&&AudioEngine){
    try{
      mixContext=new AudioEngine();
      mixGain=mixContext.createGain();
      mixGain.gain.value=select('.slide video')?.paused===false?videoLevel:backgroundLevel;
      mixContext.createMediaElementSource(music).connect(mixGain).connect(mixContext.destination);
    }catch{mixGain=null;}
  }
  if(mixContext?.state==='suspended') mixContext.resume();
  fadeMusicVolume(backgroundLevel,900);
  music.play().catch(error=>{
    if(error.name!=='AbortError') notify('This track couldn’t play. Try an MP3 in another browser.');
  });
}
function toggleMusic(){
  if(music.paused){
    play();
    fadeMusicVolume(backgroundLevel,900);
  }else{
    const pauseAt=performance.now();
    fadeMusicVolume(0,600);
    setTimeout(()=>{if(!music.paused&&performance.now()-pauseAt>=580) music.pause();},620);
  }
}
function updatePlayer(){
  const active=!music.paused;
  const label=active?'Pause music':'Play music';
  document.body.classList.toggle('playing',active);
  sound.setAttribute('aria-label',label);sound.title=label;
  const control=select('[data-action="play"]');
  if(control){
    control.innerHTML=icon(active?'pause':'play');control.setAttribute('aria-label',label);
  }
}
const time=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
function position(){
  if(!select('#seek')||!Number.isFinite(music.duration)) return;
  select('#elapsed').textContent=time(music.currentTime);
  select('#duration').textContent=time(music.duration);
  select('#seek').value=music.currentTime/music.duration*1000;
}
music.addEventListener('timeupdate',()=>{
  position();
  if(music.loop&&music.duration&&music.currentTime>=music.duration-.08){
    music.currentTime=95;
  }
});
music.addEventListener('loadedmetadata',position);
music.addEventListener('play',updatePlayer);
music.addEventListener('pause',updatePlayer);
sound.onclick=toggleMusic;
stage.oninput=e=>{
  if(e.target.id==='seek'&&Number.isFinite(music.duration)) music.currentTime=music.duration*e.target.value/1000;
};
function render(target) {
  clearTimeout(timer);
  releaseVideo();
  page=target;
  document.body.dataset.page=page;
  stage.innerHTML=({cover,home,letter:()=>cover(true),read,gallery,album,flowers,song,slideshow})[page]();
  if(page==='slideshow') showSlide();
  updatePlayer();position();
  window.scrollTo(0,0);
  stage.focus({preventScroll:true});
  fitTitle();
}
function fitTitle(){
  const title=select('h1');
  if(!title) return;
  title.style.fontSize='';
  const allowed=Math.min(innerWidth*.94,1050);
  const px=parseFloat(getComputedStyle(title).fontSize);
  if(title.scrollWidth>allowed) title.style.fontSize=Math.max(32,px*allowed/title.scrollWidth)+'px';
}
document.fonts.ready.then(fitTitle);
window.addEventListener('resize',fitTitle);
function handle(action){
  switch(action){
    case 'dismiss':select('#reader').close();break;
    case 'earlier':case 'later':
      openReason(Number(select('#reader').dataset.index)+(action==='later'?1:-1));
      break;
    case 'open':{
      const gift=select('.gift');
      if(gift.disabled) return;
      gift.disabled=true;gift.classList.add('opening');cheers();
      fireworksAudio();
      for(let i=0;i<18;i++){
        setTimeout(()=>{
          cheers(1);
          fireworksAudio(i);
        },170+i*240);
      }
      if(action==='open'&&music.paused) play();
      timer=setTimeout(()=>render(action==='open'?'home':'read'),motion.matches?0:1840);
      break;
    }
    case 'letter':render('read');break;
    case 'memories':render('gallery');break;
    case 'all':startShow(true);break;
    case 'start':startShow(false);break;
    case 'prev':case 'next':
      auto=false;slide=(slide+(action==='next'?1:-1)+count())%count();showSlide();break;
    case 'auto':{
      auto=!auto;
      const video=select('.slide video');
      if(video&&auto&&video.paused) video.play().catch(()=>notify('Tap the video to play it.'));
      else if(video&&!auto) video.pause();
      updateSlideshow();
      break;
    }
    case 'play':toggleMusic();break;
    default:render(action);
  }
}
stage.onclick=e=>{
  if(e.target.id==='reader'){
    const r=e.target.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom) e.target.close();
    return;
  }
  const button=e.target.closest('button');
  if(!button) return;
  if(button.hasAttribute('data-reason')) openReason(Number(button.dataset.reason));
  else if(button.hasAttribute('data-book')){
    albumIndex=Number(button.dataset.book);render('album');
  }else if(button.hasAttribute('data-photo')) startShow(false,Number(button.dataset.photo),false);
  else handle(button.dataset.action);
};
let swipeX;
stage.addEventListener('touchstart',e=>{
  swipeX=e.target.closest('.slide')&&!e.target.closest('video')?e.touches[0].clientX:null;
},{passive:true});
stage.addEventListener('touchend',e=>{
  if(page!=='slideshow'||swipeX==null) return;
  const dx=e.changedTouches[0].clientX-swipeX;
  if(Math.abs(dx)>45) handle(dx<0?'next':'prev');
});
document.addEventListener('keydown',e=>{
  if(select('#reader[open]')&&['ArrowLeft','ArrowRight'].includes(e.key)){
    e.preventDefault();
    handle(e.key==='ArrowLeft'?'earlier':'later');
  }
  if(select('dialog[open]')) return;
  if(e.key==='Escape'&&page!=='cover'){
    const parent={home:'cover',album:'gallery',slideshow:allAlbums?'gallery':'album'};
    render(parent[page]||'home');
  }
  if(page==='slideshow'&&['ArrowLeft','ArrowRight'].includes(e.key)) handle(e.key==='ArrowLeft'?'prev':'next');
});
changeTrack();
render('cover');
