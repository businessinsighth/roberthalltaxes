document.documentElement.classList.add('js');
const b=document.querySelector('header button'),n=document.getElementById('nav');
b.addEventListener('click',()=>b.setAttribute('aria-expanded',n.classList.toggle('open')));
n.addEventListener('click',()=>{n.classList.remove('open');b.setAttribute('aria-expanded','false')});
