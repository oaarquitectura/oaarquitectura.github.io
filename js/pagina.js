const menu=document.querySelector('.menu'),nav=document.getElementById('nav');
menu.addEventListener('click',()=>menu.setAttribute('aria-expanded',nav.classList.toggle('abierto')));
nav.addEventListener('click',e=>{if(e.target.tagName==='A'){nav.classList.remove('abierto');menu.setAttribute('aria-expanded',false)}});
document.querySelectorAll('img[data-ampliar]').forEach(img=>{
  img.tabIndex=0;
  const abrir=()=>{
    const v=document.createElement('div');v.className='visor';v.setAttribute('role','dialog');v.setAttribute('aria-label',img.alt);
    const g=new Image();g.src=img.getAttribute('src');g.alt=img.alt;
    const x=document.createElement('button');x.textContent='\u00d7';x.setAttribute('aria-label','Cerrar');
    v.append(g,x);document.body.append(v);document.body.style.overflow='hidden';x.focus();
    const cerrar=()=>{v.remove();document.body.style.overflow='';removeEventListener('keydown',tecla);img.focus({preventScroll:true})};
    const tecla=e=>{if(e.key==='Escape')cerrar()};
    addEventListener('keydown',tecla);x.addEventListener('click',cerrar);
    g.addEventListener('click',()=>v.classList.toggle('zoom'));
    v.addEventListener('click',e=>{if(e.target===v)cerrar()});
  };
  img.addEventListener('click',abrir);
  img.addEventListener('keydown',e=>{if(e.key==='Enter')abrir()});
});
