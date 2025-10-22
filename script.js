// Simple behavior: hamburger, modal toggle, auth tabs, add to cart, newsletter mock

document.addEventListener('DOMContentLoaded', ()=>{
  // set year
  document.getElementById('year').textContent = new Date().getFullYear();

  const hamburger = document.getElementById('hamburger');
  const navList = document.querySelector('.nav-list');
  hamburger?.addEventListener('click', ()=>{
    // toggle mobile nav
    navList.classList.toggle('mobile-open');
  });

  // modal
  const authModal = document.getElementById('authModal');
  const loginBtn = document.getElementById('loginBtn');
  const closeModal = document.getElementById('closeModal');
  const tabs = document.querySelectorAll('.auth-tabs .tab');
  const forms = document.querySelectorAll('.auth-form');

  loginBtn?.addEventListener('click', ()=>{ authModal.setAttribute('aria-hidden','false'); });
  closeModal?.addEventListener('click', ()=>{ authModal.setAttribute('aria-hidden','true'); });
  authModal?.addEventListener('click', (e)=>{ if(e.target === authModal) authModal.setAttribute('aria-hidden','true'); });

  tabs.forEach(t=>{
    t.addEventListener('click', ()=>{
      tabs.forEach(x=>x.classList.remove('active'));
      t.classList.add('active');
      const target = t.dataset.target;
      forms.forEach(f=>f.classList.remove('active'));
      document.getElementById(target).classList.add('active');
    });
  });

  // add to cart handler
  const cartCountEl = document.getElementById('cartCount');
  let cartCount = 0;
  document.querySelectorAll('.add-to-cart').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const name = btn.dataset.name;
      const price = parseInt(btn.dataset.price,10) || 0;
      cartCount++;
      cartCountEl.textContent = cartCount;
      showToast(`${name} added to cart`);
    });
  });

  // mock newsletter
  const newsletterForm = document.getElementById('newsletterForm');
  newsletterForm?.addEventListener('submit', (e)=>{
    e.preventDefault();
    showToast('Thanks — check your email for offers');
    newsletterForm.reset();
  });

  // auth forms (very simple client-side mock)
  document.getElementById('login')?.addEventListener('submit', (e)=>{
    e.preventDefault();
    showToast('Logged in — welcome back!');
    authModal.setAttribute('aria-hidden','true');
  });
  document.getElementById('signup')?.addEventListener('submit', (e)=>{
    e.preventDefault();
    showToast('Account created — welcome!');
    authModal.setAttribute('aria-hidden','true');
  });

});

function showToast(msg){
  const t = document.createElement('div');
  t.className = 'added-toast';
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(()=>{ t.classList.add('hide'); t.remove(); }, 2000);
}