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

  // Historia en el celular: se ven los hitos más recientes y un botón abre los demás
  var linea=document.getElementById('linea-historia');
  var verMas=document.querySelector('.chart-more');
  if(linea&&verMas&&linea.children.length>4){
    linea.classList.add('corta');
    verMas.hidden=false;
    verMas.addEventListener('click',function(){
      linea.classList.remove('corta');
      verMas.hidden=true;
      var siguiente=linea.children[4];
      if(siguiente){ siguiente.setAttribute('tabindex','-1'); siguiente.focus({preventScroll:true}); }
    });
  }

  // Aviso urgente: deja de mostrarse después de su fecha, aunque el sitio no se haya vuelto a publicar
  var aviso=document.querySelector('.aviso-urgente[data-hasta]');
  if(aviso){
    var d=new Date(), hoy=d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2);
    if(hoy>aviso.getAttribute('data-hasta')) aviso.remove();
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
      var envio=f.getAttribute('data-envio'), boton=f.querySelector('[type=submit]');
      var texto='Hola, quisiera agendar una visita a la escuela.\nNombre: '+f.nombre.value.trim()+
        '\nTeléfono: '+f.telefono.value.trim()+'\nNivel de interés: '+f.nivel.value+
        (f.mensaje.value.trim() ? '\nMensaje: '+f.mensaje.value.trim() : '');
      if(envio==='whatsapp'){
        var url='https://wa.me/'+f.getAttribute('data-whatsapp')+'?text='+encodeURIComponent(texto);
        var w=window.open(url,'_blank');
        if(w){ w.opener=null; } else { location.href=url; }
        note.textContent='Abrimos WhatsApp con tu mensaje. Si no se abrió, vuelve a pulsar el botón.';
      } else if(envio==='correo'){
        location.href='mailto:'+f.getAttribute('data-correo')+'?subject='+encodeURIComponent('Solicitud de visita')+'&body='+encodeURIComponent(texto);
        note.textContent='Abrimos tu correo con el mensaje listo. Solo falta pulsar Enviar.';
      } else if(envio==='formulario'){
        boton.disabled=true; note.textContent='Enviando…';
        fetch(f.action,{method:'POST',body:new FormData(f),headers:{Accept:'application/json'}})
          .then(function(r){
            if(!r.ok) throw new Error(r.status);
            f.reset();
            note.textContent='¡Gracias! Recibimos tu solicitud. Te llamaremos pronto para acordar el día.';
          })
          .catch(function(){
            note.classList.add('is-error');
            note.textContent='No pudimos enviar la solicitud. Revisa tu conexión e inténtalo otra vez.';
          })
          .then(function(){ boton.disabled=false; });
      }
    });
  }

  // Mapa: el de Google se carga solo al pedirlo (más rápido y sin enviar datos a Google antes)
  var mapa=document.querySelector('[data-mapa]');
  if(mapa){
    var cargar=mapa.querySelector('[data-cargar-mapa]');
    if(cargar) cargar.addEventListener('click',function(){
      var fr=document.createElement('iframe');
      fr.src=mapa.getAttribute('data-mapa'); fr.title=mapa.getAttribute('data-mapa-titulo');
      fr.setAttribute('referrerpolicy','no-referrer-when-downgrade'); fr.setAttribute('allowfullscreen','');
      mapa.innerHTML=''; mapa.appendChild(fr); fr.focus();
    });
  }

  // Noticias: filtro por tipo. La elección queda en la dirección (#avisos, #eventos, #noticias)
  var filtro=document.querySelector('[data-filtro]');
  if(filtro){
    var tarjetas=[].slice.call(document.querySelectorAll('.cards > .post-card')),
        botones=[].slice.call(filtro.querySelectorAll('button')), estado=document.getElementById('filtro-estado');
    var aplicar=function(boton,anunciar){
      var t=boton.getAttribute('data-tipo'), n=0;
      botones.forEach(function(b){ b.setAttribute('aria-pressed',b===boton?'true':'false'); });
      tarjetas.forEach(function(c){ var ver=t==='todas'||c.getAttribute('data-tipo')===t; c.hidden=!ver; if(ver) n++; });
      if(anunciar) estado.textContent='Se muestran '+(t==='todas'?'todas las publicaciones':'solo '+boton.getAttribute('data-nombre'))+': '+n+'.';
    };
    botones.forEach(function(b){
      b.addEventListener('click',function(){
        aplicar(b,true);
        var h=b.getAttribute('data-hash');
        history.replaceState(null,'',h?'#'+h:location.pathname+location.search);
      });
    });
    var desdeDireccion=function(){
      var b=botones.filter(function(b){ return b.getAttribute('data-hash')&&'#'+b.getAttribute('data-hash')===location.hash; })[0];
      aplicar(b||botones[0],false);
    };
    desdeDireccion();
    window.addEventListener('hashchange',desdeDireccion);
  }

  // Menú móvil: se cierra al elegir una sección, con Escape o al tocar fuera
  var menu=document.querySelector('.menu');
  if(menu){
    menu.querySelectorAll('a').forEach(function(a){ a.addEventListener('click',function(){ menu.open=false; }); });
    menu.addEventListener('keydown',function(e){ if(e.key==='Escape'&&menu.open){ menu.open=false; menu.querySelector('summary').focus(); } });
    document.addEventListener('click',function(e){ if(menu.open&&!menu.contains(e.target)){ menu.open=false; } });
  }

  // Botón flotante de WhatsApp: se oculta mientras se ve otro botón de WhatsApp o el pie
  var flotante=document.querySelector('.wa-float');
  if(flotante&&'IntersectionObserver' in window){
    var zonas=document.querySelectorAll('#visit, .t-contact, .info-help, .share, .site-footer'), vistas=[];
    if(zonas.length){
      var ioWa=new IntersectionObserver(function(es){
        es.forEach(function(e){
          var i=vistas.indexOf(e.target);
          if(e.isIntersecting&&i<0) vistas.push(e.target);
          if(!e.isIntersecting&&i>=0) vistas.splice(i,1);
        });
        flotante.classList.toggle('oculto',vistas.length>0);
      });
      zonas.forEach(function(z){ ioWa.observe(z); });
    }
  }

  // Noticias: copiar el enlace para compartirlo
  function copiarViejo(valor){
    // Respaldo para navegadores que no dejan usar el portapapeles moderno
    return new Promise(function(ok,no){
      var t=document.createElement('textarea'), hecho=false;
      t.value=valor; t.setAttribute('readonly',''); t.style.cssText='position:fixed;top:0;left:0;opacity:0';
      document.body.appendChild(t); t.select();
      try{ hecho=document.execCommand('copy'); }catch(e){}
      t.remove(); if(hecho){ ok(); } else { no(); }
    });
  }
  function copiar(valor){
    if(navigator.clipboard&&window.isSecureContext){
      return navigator.clipboard.writeText(valor).catch(function(){ return copiarViejo(valor); });
    }
    return copiarViejo(valor);
  }
  document.querySelectorAll('[data-copiar]').forEach(function(b){
    var texto=b.querySelector('span'), original=texto.textContent, espera;
    function avisar(msj){
      texto.textContent=msj; b.focus();
      clearTimeout(espera);
      espera=setTimeout(function(){ texto.textContent=original; },2500);
    }
    b.addEventListener('click',function(){
      copiar(b.getAttribute('data-copiar')).then(function(){ avisar('¡Enlace copiado!'); },function(){ avisar('No se pudo copiar'); });
    });
  });

  // Galería: visor de fotos. Sin JavaScript, cada miniatura abre la foto sola.
  var grid=document.querySelector('[data-visor]'), visor=document.getElementById('visor');
  if(grid&&visor&&typeof visor.showModal==='function'){
    var links=[].slice.call(grid.querySelectorAll('a')), actual=0, x0=null, y0=null;
    var foto=visor.querySelector('[data-foto]'), pie=visor.querySelector('[data-pie]'),
        pos=visor.querySelector('[data-pos]'), aviso=visor.querySelector('[data-aviso]');
    var mostrar=function(n){
      actual=(n+links.length)%links.length;
      var a=links[actual], alt=a.querySelector('img').alt;
      foto.src=a.href; foto.alt=alt;
      pie.textContent=a.getAttribute('data-pie')||''; pie.hidden=!pie.textContent;
      pos.textContent=actual+1;
      aviso.textContent='Foto '+(actual+1)+' de '+links.length+(alt?'. '+alt:'');
      // Precargar la anterior y la siguiente
      [actual+1,actual-1].forEach(function(k){ new Image().src=links[(k+links.length)%links.length].href; });
    };
    links.forEach(function(a,n){
      a.addEventListener('click',function(e){
        if(e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey) return; // abrir en otra pestaña sigue funcionando
        e.preventDefault(); aviso.textContent=''; mostrar(n); visor.showModal();
      });
    });
    var boton=function(sel,fn){ var b=visor.querySelector(sel); if(b) b.addEventListener('click',fn); };
    boton('[data-anterior]',function(){ mostrar(actual-1); });
    boton('[data-siguiente]',function(){ mostrar(actual+1); });
    boton('[data-cerrar]',function(){ visor.close(); });
    visor.addEventListener('keydown',function(e){
      if(links.length<2) return;
      var k={ArrowLeft:actual-1,ArrowRight:actual+1,Home:0,End:links.length-1}[e.key];
      if(k!==undefined){ e.preventDefault(); mostrar(k); }
    });
    // Tocar el fondo oscuro cierra el visor
    visor.addEventListener('click',function(e){ if(e.target===visor||e.target.classList.contains('viewer-stage')) visor.close(); });
    // Al cerrar, el foco vuelve a la miniatura de la última foto vista
    visor.addEventListener('close',function(){ links[actual].focus(); });
    // Deslizar el dedo para pasar de foto
    visor.addEventListener('touchstart',function(e){ x0=e.touches[0].clientX; y0=e.touches[0].clientY; },{passive:true});
    visor.addEventListener('touchend',function(e){
      if(x0===null||links.length<2) return;
      var dx=e.changedTouches[0].clientX-x0, dy=e.changedTouches[0].clientY-y0; x0=null;
      if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)) mostrar(dx<0?actual+1:actual-1);
    },{passive:true});
  }
})();
