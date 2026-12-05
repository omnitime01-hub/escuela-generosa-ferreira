(function(){
  // Historia: las marcas se dibujan al llegar a la sección
  var marks=document.querySelectorAll('.mark');
  if(marks.length){
    if('IntersectionObserver' in window){
      var io=new IntersectionObserver(function(es){
        es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} });
      },{threshold:.6});
      marks.forEach(function(m){ io.observe(m); });
    } else {
      marks.forEach(function(m){ m.classList.add('in'); });
    }
  }

  // Formulario de visitas
  var f=document.getElementById('visit'), note=document.getElementById('note');
  if(f&&note){
    f.addEventListener('submit',function(ev){
      ev.preventDefault();
      var bad=[f.nombre,f.telefono].filter(function(i){ return !i.value.trim(); });
      [f.nombre,f.telefono].forEach(function(i){
        if(bad.indexOf(i)>-1){ i.setAttribute('aria-invalid','true'); i.setAttribute('aria-describedby','note'); }
        else { i.removeAttribute('aria-invalid'); i.removeAttribute('aria-describedby'); }
      });
      if(bad.length){
        note.classList.add('is-error');
        note.textContent=bad.length===2 ? 'Falta tu nombre y un teléfono para poder llamarte.' : (bad[0]===f.nombre ? 'Falta tu nombre.' : 'Falta un teléfono o WhatsApp para poder llamarte.');
        bad[0].focus(); return;
      }
      note.classList.remove('is-error');
      note.textContent='Vista previa: en el sitio real, esta solicitud le llegaría a la directora.';
    });
  }

  // Menú móvil: se cierra al elegir una sección, con Escape o al tocar fuera
  var menu=document.querySelector('.menu');
  if(menu){
    menu.querySelectorAll('a').forEach(function(a){ a.addEventListener('click',function(){ menu.open=false; }); });
    menu.addEventListener('keydown',function(e){ if(e.key==='Escape'&&menu.open){ menu.open=false; menu.querySelector('summary').focus(); } });
    document.addEventListener('click',function(e){ if(menu.open&&!menu.contains(e.target)){ menu.open=false; } });
  }
})();
