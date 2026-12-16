// Pip: the little android in the corner (model: assets/avatar, CC0). Explains each section and misbehaves in between.
// Scripted, not a live AI: the site is static, so there is nowhere safe to keep an API key.
(()=>{
if(sessionStorage.pegGone)return;
if(matchMedia('(max-width:760px),(max-height:500px)').matches)return; // no Pip on phones
const page=location.pathname.split('/').pop().replace('.html','')||'index';

const INTRO={
  index:'Hi, I’m Pip. I look after things around here. Point at a card and I’ll tell you what’s on it, or tap me for a tour.',
  experience:'This is the day-job shelf. Tap me and I’ll walk you through it.',
  university:'University days. There’s a trophy in here somewhere. Tap me.',
  personal:'Things built for home, not for a boss. Tap me for the tour.',
  ai:'Where the computers learn things. Tap me and I’ll translate.'
};
// keyed by the heading on the card
const SAYS={
  'Freelance':'Websites for real businesses: medical supplies, construction, wearables.',
  'Experience':'The ERP, the site safety platform, and earlier studio work. The proof drawer.',
  'University':'CivicSense lives here: report a pothole and it reaches the right office.',
  'Personal':'A prayer tracker, a family document vault and a library of saved skills.',
  'AI & ML':'Models that spot potholes, read number plates and grade air quality.',
  'Himmeltek ERP':'A company’s books, moving off Excel. Invoices, vouchers and sales tax in one place, and it won’t save books that don’t balance. Built solo.',
  'Talkpool site safety platform':'It watches work sites for missing safety gear. The data shown here is sample data.',
  'Restaurant demo':'A demo restaurant site from the Megatronix days.',
  'Agency demo':'A demo agency site with plenty of scroll animation.',
  'Wani Beauty Salon':'A salon concept. Not launched, still pretty.',
  'EasyRide & Tours':'Advice only on this one. Someone else built it.',
  'Noor':'A prayer tracker that works offline. More than 80 people use it.',
  'Family Vault':'Family documents, encrypted, on PC and phone.',
  'Skill Vault':'A library for repos and skills worth keeping.',
  'Final Year Project':'CivicSense won 3rd place at the BUIC Open House. A team effort.',
  'Gym website':'A gym site with a fitness chatbot. The live demo is only partly working.',
  'CivicSense image classifier':'Pothole, garbage or normal? It decides on the phone, about 92% right in testing.',
  'Vehicle number plate':'Finds the number plate in a photo, then reads it.',
  'FitGenius':'A fitness chatbot that looks things up before it answers.',
  'Air quality':'Sixteen fuzzy rules and four pollutants. 90% in testing.'
};
const lineFor=title=>{title=title.trim();const k=Object.keys(SAYS).find(k=>title.startsWith(k));return k&&SAYS[k]};

document.body.insertAdjacentHTML('beforeend',`<div class="peg ${page}">
  <p class="peg-say" role="status"></p>
  <button class="peg-x" type="button" aria-label="Send Pip away">×</button>
  <button class="peg-body" type="button" aria-label="Ask Pip about this page">
    <model-viewer src="assets/avatar/robot.glb" alt="" autoplay animation-name="Idle" camera-orbit="-15deg 82deg 135%" max-camera-orbit="auto auto 200%" interaction-prompt="none" disable-zoom><span slot="progress-bar"></span></model-viewer>
  </button></div>`);
const peg=document.querySelector('.peg'),say=peg.querySelector('.peg-say'),body=peg.querySelector('.peg-body');

let hush;
function talk(text){
  if(!text)return;
  say.textContent=text;say.classList.add('show');
  hideIn(7000);
}
function hideIn(ms){clearTimeout(hush);hush=setTimeout(()=>say.classList.remove('show'),ms)}

// each section explains itself when pointed at
const sections=[...document.querySelectorAll('.line li, main .tile, main .fyp')];
const about=el=>lineFor(el.querySelector('h2')?.textContent||'');
for(const el of sections){
  // shows while the pointer is on the card, goes 0.5s after it leaves
  el.addEventListener('pointerenter',()=>talk(about(el)));
  el.addEventListener('focusin',()=>talk(about(el)));
  el.addEventListener('pointerleave',()=>hideIn(500));
  el.addEventListener('focusout',()=>hideIn(500));
}
// tap for a tour: one section after another
let at=0;
body.onclick=()=>{
  play('Jump');
  if(!sections.length)return talk(INTRO[page]);
  const el=sections[at++%sections.length];
  el.scrollIntoView({block:'center',inline:'center'});
  talk(about(el));
};
peg.querySelector('.peg-x').onclick=()=>{sessionStorage.pegGone=1;peg.remove()};

// the weird stuff: the robot's own animations, plus a few tricks done to the whole box
const bot=peg.querySelector('model-viewer');
const MOVES=['Dance','Jump','Wave','ThumbsUp','Punch','Yes','No','Sitting','Death','WalkJump'];
const TRICKS=[...MOVES,'spin','moonwalk','peek','upside'];
const still=matchMedia('(prefers-reduced-motion:reduce)');
if(still.matches)bot.removeAttribute('autoplay');
let rest;
function play(trick){
  if(still.matches)return;
  clearTimeout(rest);body.className='peg-body';void body.offsetWidth; // restart the animation
  bot.animationName=MOVES.includes(trick)?trick:trick==='moonwalk'?'Walking':'Idle';
  if(!MOVES.includes(trick))body.classList.add(trick);
  bot.play();
  rest=setTimeout(()=>{body.className='peg-body';bot.animationName='Idle'},3200);
}
setInterval(()=>{if(!document.hidden&&bot.animationName!=='Dance')play(TRICKS[Math.random()*TRICKS.length|0])},5000);
document.head.append(Object.assign(document.createElement('script'),
  {type:'module',src:'https://ajax.googleapis.com/ajax/libs/model-viewer/4.0.0/model-viewer.min.js'}));

setTimeout(()=>{talk(INTRO[page]);play('Wave')},1600);
})();
