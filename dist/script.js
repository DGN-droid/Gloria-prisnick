(function(){
  const toggle=document.querySelector('[data-lang-toggle]');
  const root=document.documentElement;
  const stored=localStorage.getItem('gloria-lang')||'en';
  function setLanguage(lang){
    root.lang=lang;
    document.querySelectorAll('[data-en][data-fr]').forEach(el=>{el.textContent=el.dataset[lang];});
    if(toggle){toggle.classList.toggle('is-fr',lang==='fr');toggle.setAttribute('aria-label',lang==='en'?'Switch to French':'Passer en anglais');}
    localStorage.setItem('gloria-lang',lang);
  }
  setLanguage(stored);
  if(toggle) toggle.addEventListener('click',()=>setLanguage(root.lang==='en'?'fr':'en'));
  document.querySelectorAll('.site-header').forEach(header=>{
    const nav=header.querySelector('.main-nav');
    const actions=header.querySelector('.header-actions');
    if(!nav||!actions) return;
    let menuToggle=header.querySelector('.menu-toggle');
    if(!menuToggle){
      menuToggle=document.createElement('button');
      menuToggle.className='menu-toggle';
      menuToggle.type='button';
      menuToggle.innerHTML='<span></span><span></span><span></span>';
      actions.prepend(menuToggle);
    }
    menuToggle.setAttribute('aria-label','Open menu');
    menuToggle.setAttribute('aria-expanded','false');
    const closeMenu=()=>{
      document.body.classList.remove('menu-open');
      menuToggle.setAttribute('aria-expanded','false');
      menuToggle.setAttribute('aria-label','Open menu');
    };
    menuToggle.addEventListener('click',()=>{
      const open=document.body.classList.toggle('menu-open');
      menuToggle.setAttribute('aria-expanded',String(open));
      menuToggle.setAttribute('aria-label',open?'Close menu':'Open menu');
    });
    nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));
    window.addEventListener('resize',()=>{if(window.innerWidth>850) closeMenu();});
  });
  document.querySelectorAll('[data-carousel]').forEach(carousel=>{
    const track=carousel.querySelector('.portrait-track');
    const slides=[...carousel.querySelectorAll('.portrait-frame')];
    const dots=[...carousel.querySelectorAll('.carousel-dots button')];
    if(!track||slides.length<2) return;
    let current=0;
    let timer;
    const showSlide=index=>{
      current=(index+slides.length)%slides.length;
      track.style.transform=`translateX(-${current*100}%)`;
      dots.forEach((dot,i)=>{
        dot.classList.toggle('is-active',i===current);
        dot.setAttribute('aria-current',i===current?'true':'false');
      });
    };
    const start=()=>{clearInterval(timer);timer=setInterval(()=>showSlide(current+1),4800);};
    dots.forEach((dot,i)=>dot.addEventListener('click',()=>{showSlide(i);start();}));
    carousel.addEventListener('mouseenter',()=>clearInterval(timer));
    carousel.addEventListener('mouseleave',start);
    carousel.addEventListener('focusin',()=>clearInterval(timer));
    carousel.addEventListener('focusout',start);
    if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches) start();
  });
  const form=document.querySelector('#contact-form');
  const status=document.querySelector('#form-status');
  if(form&&status) form.addEventListener('submit',event=>{
    event.preventDefault();
    status.textContent=root.lang==='fr'?'Merci — votre message est prêt à être envoyé.':'Thank you — your message is ready to send.';
    form.reset();
  });
})();
