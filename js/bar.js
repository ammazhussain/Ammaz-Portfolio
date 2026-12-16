// The one copy of the Get in touch screen. Without JS the button stays a mailto link.
document.body.insertAdjacentHTML('beforeend',`
<div id="touch" class="sheet" role="dialog" aria-modal="true" aria-label="Get in touch" tabindex="-1">
  <button class="close" type="button">Close</button>
  <h3>Get in touch</h3>
  <div class="cols">
  <p class="brief">I’m a Trainee Engineer on the AI Visual Team at <a href="https://talkpool.com" target="_blank" rel="noopener">Talkpool</a> Pakistan, currently working on a multi-site safety monitoring web platform: QA testing, UI redesign, responsive improvements and a work order module prototype. Alongside that, I’m building a multi-tenant accounting ERP for Himmeltek International, due to go live in January 2027.</p>
  <ul class="links">
    <li><a href="https://github.com/ammazhussain" target="_blank" rel="noopener"><b>GitHub</b><span>github.com/ammazhussain</span></a></li>
    <li><a href="https://www.instagram.com/ammazhussain1/" target="_blank" rel="noopener"><b>Instagram</b><span>@ammazhussain1</span></a></li>
    <li><a href="mailto:ammazammaz.ussain2002@gmail.com"><b>Email</b><span>ammazammaz.ussain2002@gmail.com</span></a></li>
    <li><a href="tel:+923258852525"><b>Phone</b><span>+92 325 8852525</span></a></li>
  </ul>
  </div>
</div>`);
// a plain fixed layer, built like the Freelance page panels: a <dialog> let the page show round iPhone Safari's address bar
const touch=document.getElementById('touch'),opener=document.querySelector('header .hbtn');
function show(on){
  touch.classList.toggle('open',on);
  for(const el of document.querySelectorAll('body>header,body>main,body>.peg'))el.inert=on;
  (on?touch:opener).focus({preventScroll:true});
}
opener.onclick=e=>{e.preventDefault();show(true)};
touch.querySelector('.close').onclick=()=>show(false);
addEventListener('keydown',e=>{if(e.key==='Escape'&&touch.classList.contains('open'))show(false)});
