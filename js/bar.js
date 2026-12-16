// The one copy of the Get in touch screen. Without JS the button stays a mailto link.
document.body.insertAdjacentHTML('beforeend',`
<dialog id="touch" aria-label="Get in touch">
  <form method="dialog"><button class="close">Close</button></form>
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
</dialog>`);
const touch=document.getElementById('touch');
document.querySelector('header .hbtn').onclick=e=>{e.preventDefault();touch.showModal()};
